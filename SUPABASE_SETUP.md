# Supabase Database Setup Guide

## What Was Just Done

Your Supabase PostgreSQL database now has **3 fully functional tables** with all your portfolio data:

### Tables Created:

1. **`projects`** (8 rows)
   - Stores your portfolio projects with: id, title, client, year, category, image, featured status

2. **`company_details`** (1 row)
   - Your company profile: name, tagline, contact info, social links, stats, and team description

3. **`pricing_packages`** (3 rows)
   - Your service packages: Launch Website, Business Website, Growth Package with features & pricing

---

## How to View Your Data in Supabase

### Step 1: Open Supabase Dashboard
1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Log in with your account
3. Select your project

### Step 2: Navigate to the SQL Editor
1. In the left sidebar, click **"SQL Editor"**
2. You'll see your tables listed at the bottom under "Recent Queries"

### Step 3: View Tables
Click on **"Table Editor"** in the left sidebar → You'll see all 3 tables:
- `company_details`
- `pricing_packages`
- `projects`

### Step 4: Query Your Data
In the SQL Editor, run these queries to see your data:

```sql
-- View all projects
SELECT * FROM projects ORDER BY n ASC;

-- View company details
SELECT * FROM company_details;

-- View pricing packages
SELECT * FROM pricing_packages ORDER BY n ASC;
```

---

## How CRUD Works Now

Your app has **4 main operations** that sync with Supabase:

### CREATE (Add New)
✅ Add a new project in the admin panel → Saved to Supabase  
✅ Add a new pricing package → Saved to Supabase

### READ (View/Fetch)
✅ App loads all data from Supabase when you visit  
✅ Falls back to localStorage cache if Supabase is offline (but syncs when back online)

### UPDATE (Edit)
✅ Edit a project → Changes saved to Supabase immediately  
✅ Edit company details → Updates propagate across all your devices

### DELETE (Remove)
✅ Delete a project → Removed from Supabase  
✅ Auto-renumbers remaining projects

---

## Verify It's Working

### Test on Multiple Devices

**Device 1:**
1. Go to http://your-site/admin
2. Login with your credentials
3. Edit a project (e.g., change the title)
4. Click Save

**Device 2:**
1. Refresh the page
2. You should see the updated data instantly
3. All changes are from the same database

### Check Supabase Directly
1. In [Supabase Dashboard](https://app.supabase.com)
2. Go to SQL Editor
3. Run: `SELECT * FROM projects;`
4. You'll see your changes reflected in real-time

---

## Architecture

```
Your App (Multiple Devices)
         ↓
    Admin Dashboard
         ↓
    Supabase Client
         ↓
Supabase Database (Single Source of Truth)
   ├── projects table
   ├── company_details table
   └── pricing_packages table
         ↓
    All Changes Sync Across Devices
```

**Before:** Each device had its own localStorage → Different data on each laptop  
**Now:** All devices read from the same Supabase database → Unified data everywhere

---

## Common Actions

### View Raw Data
```sql
-- See all projects with their data
SELECT id, n, title, client, year, tag, featured FROM projects;

-- See company contact info
SELECT name, contact FROM company_details;
```

### Manual Edits (if needed)
```sql
-- Update project featured status
UPDATE projects SET featured = true WHERE id = 'verra';

-- Update stats
UPDATE company_details 
SET stats = '{"websitesShipped": 40, "brandsLaunched": 25, "avgPageSpeed": 96, "deliveryTime": 7}'
WHERE id = 1;
```

---

## Troubleshooting

### "I don't see the tables in Supabase"
1. Make sure you're logged into the correct Supabase project
2. Check the correct region/database
3. Go to SQL Editor → Run: `SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';`

### "Changes aren't syncing"
1. Check your internet connection
2. Verify `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are correct
3. Check the browser console for errors (F12)
4. Look at server logs for API errors

### "Still seeing old localStorage data"
- Clear your browser cache: Right-click → Inspect → Storage → Clear All
- Or use: `localStorage.clear()` in the browser console
- Refresh the page

---

## Environment Variables (Already Set)
Your `.env.project` file has all these configured:
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Public API key for your app
- `SUPABASE_SERVICE_ROLE_KEY` - Server-side key (admin operations)

You don't need to do anything - it's all connected!

---

## Next Steps

1. ✅ Database is created and populated
2. ✅ Your app reads/writes to Supabase
3. ✅ Test editing on multiple devices - data will sync!
4. ✅ Use the Supabase dashboard to monitor changes

**You now have a true multi-device synchronized portfolio management system!**
