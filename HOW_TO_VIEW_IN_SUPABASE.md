# How to View Your Data in Supabase Dashboard

## ✅ Your Database is Live

Your Supabase database now contains:
- **8 projects** (portfolio work samples)
- **1 company profile** (your business details)
- **3 pricing packages** (service offerings)

---

## Step-by-Step Guide to View Your Data

### Step 1: Go to Supabase Dashboard
```
https://app.supabase.com
```
Log in with your Supabase account.

### Step 2: Select Your Project
- Look at the project list
- Click on your project name (the one connected to cophycode portfolio)

### Step 3: Access Table Editor
In the left sidebar, you'll see navigation options:
```
┌─ Authentication
├─ SQL Editor        ← Click here first time
├─ Table Editor      ← Or click here
├─ Triggers
├─ Functions
└─ Extensions
```

**Click on "Table Editor"**

### Step 4: View Your Tables
You'll now see 3 tables in the center:
```
📋 Tables:
├─ company_details  (1 row)
├─ pricing_packages (3 rows)
└─ projects         (8 rows)
```

Click on each table to see the data:

---

## What You'll See

### Table 1: `projects`
Shows your portfolio projects:
```
id         │ n  │ title                  │ client             │ year │ tag       │ featured
───────────┼────┼────────────────────────┼────────────────────┼──────┼───────────┼─────────
verra      │ 01 │ Verra Studio           │ Verra Co.          │ 2025 │ Website   │ true
northbean  │ 02 │ Northbean Coffee       │ Northbean Roasters │ 2025 │ Website   │ true
lumen      │ 03 │ Lumen Wellness         │ Lumen Labs         │ 2024 │ Branding  │ true
helio      │ 04 │ Helio Magazine CMS     │ Helio Press        │ 2024 │ Website   │ true
... (4 more)
```

### Table 2: `company_details`
Shows your business info:
```
id │ name      │ tagline               │ contact (JSON)                    │ stats (JSON)
───┼───────────┼───────────────────────┼──────────────────────────────────┼──────────────
1  │ cophycode │ Design. Develop. Grow.│ {email, whatsapp, location, ...} │ {websites, brands, speed, ...}
```

Click on the `contact` or `stats` column to expand and see nested data.

### Table 3: `pricing_packages`
Shows your service packages:
```
id │ n  │ name                │ price       │ featured
───┼────┼─────────────────────┼─────────────┼──────────
1  │ 01 │ Launch Website      │ ₹4,999      │ false
2  │ 02 │ Business Website    │ ₹9,999      │ true
3  │ 03 │ Growth Package      │ ₹14,999+    │ false
```

---

## Test CRUD Operations

### To Edit Data in Supabase:
1. Click on any row
2. Click the **pencil icon** ✏️
3. Edit the value
4. Press Enter or click Save

**Example:** Change a project title:
- Click on the "Verra Studio" row
- Click the title cell
- Change it to "Verra Design Studio"
- Save
- **Your app will immediately reflect this change across all devices!**

### To Add New Data:
1. Click the **"Insert row"** button at the top
2. Fill in the fields
3. Click Save
4. Your app will fetch this new data

### To Delete Data:
1. Click on the row
2. Click the **trash icon** 🗑️
3. Confirm deletion

---

## View with SQL Queries

If you prefer SQL (more advanced):

1. Click **"SQL Editor"** in the left sidebar
2. Click **"New Query"**
3. Paste one of these:

```sql
-- View all projects
SELECT * FROM projects ORDER BY n ASC;

-- View company details
SELECT * FROM company_details;

-- View pricing packages
SELECT * FROM pricing_packages ORDER BY n ASC;

-- Count all data
SELECT 'projects' as table_name, COUNT(*) as count FROM projects
UNION ALL
SELECT 'company_details', COUNT(*) FROM company_details
UNION ALL
SELECT 'pricing_packages', COUNT(*) FROM pricing_packages;
```

4. Click **"Run"** (the play button ▶️)

---

## Verify Sync Across Devices

### Test on Device 1:
1. Go to your portfolio app: `http://your-site/admin`
2. Edit a project (change the title or featured status)
3. Save
4. Check Supabase → You'll see the change immediately

### Test on Device 2:
1. Refresh the page on a different laptop
2. The new data appears instantly
3. No more sync problems!

---

## Common Questions

### "Where do I find the JSON data in contact and stats?"
Click on the `contact` or `stats` column header → A popup shows the full JSON:
```json
{
  "email": "hello@cophycode.com",
  "whatsapp": "+91 · on request",
  "location": "Remote · India",
  "timezone": "GMT +5:30",
  "instagram": "#",
  "linkedin": "#",
  "dribbble": "#",
  "github": "#"
}
```

### "Can I edit JSON fields?"
Yes! Click on the field → A JSON editor opens → Edit and save.

### "How often does data sync?"
- **Real-time:** Your app fetches data when you first load it
- **When you edit:** Changes save to Supabase immediately
- **Across devices:** Every refresh shows the latest data from the database

### "What if I accidentally delete something?"
1. Go to Supabase → SQL Editor
2. Run: `SELECT * FROM projects WHERE deleted_at IS NOT NULL;` (if soft delete is enabled)
3. Or check backups in Settings → Backups

---

## Architecture Overview

```
┌─ Laptop 1 (Admin Dashboard) ──────┐
│  Edit Project                       │
│  Click Save                         │
└────────────┬────────────────────────┘
             │
             ▼
       Supabase Client
       (Your App)
             │
             ▼
    ┌─ Supabase Database ──────┐
    │   PostgreSQL             │
    │                          │
    │  • projects (8 rows)     │
    │  • company_details       │
    │  • pricing_packages      │
    └──────────┬───────────────┘
             │
    ┌────────┴────────┐
    ▼                 ▼
┌─ Laptop 2 ──┐   ┌─ Phone ──┐
│ Refresh     │   │ Refresh  │
│ See change! │   │ Change!! │
└─────────────┘   └──────────┘
```

---

## Your Data Is Now Persistent

Before: localStorage on each device → Different data  
**Now: Supabase PostgreSQL → Same data everywhere** ✅

**All CRUD operations work! Test it now! 🚀**
