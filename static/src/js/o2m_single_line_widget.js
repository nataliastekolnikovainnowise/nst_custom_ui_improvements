/** @odoo-module **/

import { registry } from "@web/core/registry";
import { X2ManyField } from "@web/views/fields/x2many/x2many_field";
import { ListRenderer } from "@web/views/list/list_renderer";

/**
 * Custom ListRenderer that ensures only one empty line is visible.
 */
class SingleLineListRenderer extends ListRenderer {
    get emptyRowIds() {
        const recordCount = this.props.list.records.length;
        const canCreate = this.displayRowCreates;

        if (recordCount === 0 && canCreate) {
            // Показываем ровно одну пустую строку
            return [0];
        }
        return [];
    }
}

/**
 * Custom X2Many field (extends base behavior).
 */
export class X2ManyFieldSingleLine extends X2ManyField {
    static template = "web.X2ManyField";

    static props = {
        ...X2ManyField.props,
        context: { type: Object, optional: true },
    };

    static components = {
        ...X2ManyField.components,
        ListRenderer: SingleLineListRenderer,
    };

    setup() {
        super.setup();
        console.log("✅ One2Many Single Line initialized for:", this.props.name);
    }
}

registry.category("fields").add("one2many_single_line", {
    component: X2ManyFieldSingleLine,
    supportedTypes: ["one2many"],
});

console.log("✅ one2many_single_line widget loaded successfully");
