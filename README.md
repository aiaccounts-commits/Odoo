# Odoo 20 Community (with Enterprise-Style Home Menu)

This repository contains **Odoo 20 Community** (`server/`) along with the custom **`web_home_menu`** addon (`custom_addons/web_home_menu`) that replaces Community's default Discuss landing screen and top-left dropdown with a full-screen application grid launcher.

## Features
- Full Odoo 20 Community server and addons under `server/`
- Custom `web_home_menu` module (`custom_addons/web_home_menu`) providing:
  - Full-screen centered app grid on login (`/odoo`)
  - Type-to-search filtering and keyboard arrow / `Esc` navigation
  - Top-left Home Menu toggle and back-to-app navigation

## Quick Start

1. **Prerequisites**
   - Python 3.12+ (with Odoo dependencies from `server/requirements.txt`)
   - PostgreSQL 16+

2. **Create configuration**
   Copy `server/odoo.conf.example` to `server/odoo.conf` and update your PostgreSQL credentials and `addons_path`:
   ```ini
   [options]
   db_host = localhost
   db_user = odoo
   db_password = your_password
   db_port = 5432
   addons_path = /path/to/Odoo_Community/server/odoo/addons,/path/to/Odoo_Community/custom_addons
   default_productivity_apps = True
   ```

3. **Initialize database and install `web_home_menu`**
   ```bash
   python server/odoo-bin -c server/odoo.conf -d my_odoo_db -i base,web_home_menu --stop-after-init
   ```

4. **Start Odoo**
   ```bash
   python server/odoo-bin -c server/odoo.conf -d my_odoo_db
   ```

5. **Open in browser**
   Visit: **http://localhost:8069/odoo**
