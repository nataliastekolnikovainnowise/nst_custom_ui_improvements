# -*- coding: utf-8 -*-
{
    "name": "NST Custom UI Improvements",
    "version": "18.0.1.0.0",
    "category": "Customizations",
    "summary": "UI improvements: One2many single line widget, systray date, validation styling",
    "description": """
NST Custom UI Improvements
==========================
1. One2many widget that shows only a single empty line instead of 4
2. Remove red highlighting for required char field labels
3. Display current date in the systray with link
4. Show salesperson in activity popup
    """,
    "author": "NATALIA STEKOLNIKOVA",
    "website": "",
    "depends": [
        "base",
        "web",
        "sale",
        "mail",
    ],
    "data": [
        "views/sale_order_singleline_view.xml",
        "views/sale_order_views.xml",
        "views/sale_order_form_singleline.xml",
    ],
    "assets": {
        "web.assets_backend": [
            "nst_custom_ui_improvements/static/src/js/o2m_single_line_widget.js",
            "nst_custom_ui_improvements/static/src/css/remove_label_red_highlight.css",
            "nst_custom_ui_improvements/static/src/css/readonly_highlight.css",
            "nst_custom_ui_improvements/static/src/js/clock_salesperson_widget.js",
            "nst_custom_ui_improvements/static/src/xml/systray_date.xml",
            "nst_custom_ui_improvements/static/src/js/systray_date_widget.js",
            "nst_custom_ui_improvements/static/src/xml/activity_salesperson.xml",
        ],
    },
    "installable": True,
    "application": False,
    "auto_install": False,
    "license": "LGPL-3",
}

