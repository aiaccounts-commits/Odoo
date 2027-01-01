# Part of Odoo. See LICENSE file for full copyright and licensing details.
{
    "name": "Home Menu App Switcher",
    "version": "20.0.1.0.0",
    "category": "Theme/Backend",
    "summary": "Enterprise-style full-screen application grid Home Menu for Odoo Community",
    "author": "Custom",
    "license": "LGPL-3",
    "depends": ["web"],
    "installable": True,
    "auto_install": False,
    "assets": {
        "web.assets_backend": [
            "web_home_menu/static/src/home_menu/home_menu.scss",
            "web_home_menu/static/src/home_menu/home_menu_service.js",
            "web_home_menu/static/src/home_menu/home_menu.js",
            "web_home_menu/static/src/home_menu/home_menu.xml",
            "web_home_menu/static/src/navbar/navbar_patch.js",
            "web_home_menu/static/src/navbar/navbar_patch.xml",
            "web_home_menu/static/src/webclient/webclient_patch.js",
            "web_home_menu/static/src/webclient/webclient_patch.xml",
        ],
    },
}
