/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { ActivityListPopover } from "@mail/core/web/activity_list_popover";
import { useService } from "@web/core/utils/hooks";

patch(ActivityListPopover.prototype, {
    
    setup() {
        super.setup(...arguments);
        this.orm = useService("orm");
        this._salespersonCache = null;
    },

    get salespersonName() {
        // Если уже загружали - вернуть кэш
        if (this._salespersonCache) {
            return this._salespersonCache;
        }

        // Асинхронно загружаем
        this._loadSalespersonAsync();
        return null;
    },

    async _loadSalespersonAsync() {
        const activities = this.activities || [];
        
        for (const activity of activities) {
            if (activity.res_model === 'sale.order') {
                try {
                    const orders = await this.orm.searchRead(
                        'sale.order',
                        [['id', '=', activity.res_id]],
                        ['user_id']
                    );

                    if (orders && orders.length > 0 && orders[0].user_id) {
                        this._salespersonCache = orders[0].user_id[1];
                        this.render(); // Перерисовываем
                        break;
                    }
                } catch (error) {
                    console.error('Error loading salesperson:', error);
                }
            }
        }
    }
});

console.log("Clock Salesperson Widget loaded");
