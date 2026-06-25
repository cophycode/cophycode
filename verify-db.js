#!/usr/bin/env node

/**
 * Database Verification Script
 * Run this to verify all tables exist and have data
 * Usage: NODE_TLS_REJECT_UNAUTHORIZED=0 node verify-db.js
 */

import { Client } from 'pg';

async function verify() {
  const client = new Client({
    connectionString: process.env.POSTGRES_URL_NON_POOLING
  });

  try {
    console.log('\n🔍 Verifying Supabase Database Setup...\n');
    
    await client.connect();
    console.log('✅ Connected to PostgreSQL Database\n');

    // Check tables exist
    const tablesResult = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);

    console.log('📊 Tables Found:');
    tablesResult.rows.forEach(row => {
      console.log(`   ✓ ${row.table_name}`);
    });
    console.log('');

    // Check data in each table
    const projectsCount = await client.query('SELECT COUNT(*) FROM projects');
    const detailsCount = await client.query('SELECT COUNT(*) FROM company_details');
    const packagesCount = await client.query('SELECT COUNT(*) FROM pricing_packages');

    console.log('📈 Data in Tables:');
    console.log(`   • projects: ${projectsCount.rows[0].count} rows`);
    console.log(`   • company_details: ${detailsCount.rows[0].count} rows`);
    console.log(`   • pricing_packages: ${packagesCount.rows[0].count} rows`);
    console.log('');

    // Show sample data
    console.log('📋 Sample Data:');
    
    const projects = await client.query('SELECT id, title, client, featured FROM projects LIMIT 3');
    console.log('\n   Projects:');
    projects.rows.forEach(p => {
      console.log(`     • ${p.title} (${p.client}) - Featured: ${p.featured}`);
    });

    const details = await client.query('SELECT name, tagline FROM company_details');
    console.log('\n   Company:');
    console.log(`     • ${details.rows[0].name}: "${details.rows[0].tagline}"`);

    const packages = await client.query('SELECT name, price, featured FROM pricing_packages');
    console.log('\n   Packages:');
    packages.rows.forEach(pkg => {
      console.log(`     • ${pkg.name} (${pkg.price}) - Featured: ${pkg.featured}`);
    });

    console.log('\n✨ All databases set up correctly!\n');
    console.log('🚀 How to view in Supabase:');
    console.log('   1. Go to https://app.supabase.com');
    console.log('   2. Open Table Editor in the left sidebar');
    console.log('   3. Click on "projects", "company_details", or "pricing_packages"');
    console.log('\n');

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  } finally {
    await client.end();
  }
}

verify();
