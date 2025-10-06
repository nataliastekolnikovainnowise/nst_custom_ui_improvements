/** @odoo-module **/
import { Component } from "@odoo/owl";
import { registry } from "@web/core/registry";
export class SystrayDateWidget extends Component {
    static template = "nst_custom_ui_improvements.SystrayDateWidget";
    setup() {
        this.state = {
            currentDate: this.getCurrentDate(),
        };
        
        this.updateInterval = setInterval(() => {
            this.state.currentDate = this.getCurrentDate();
            this.render();
        }, 60000);
    }
    getCurrentDate() {
        const now = new Date();
        return now.toLocaleDateString('ru-RU', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
    }
    onDateClick(ev) {
        ev.preventDefault();
        window.open('https://calendar.google.com', '_blank');
    }
    willUnmount() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }
    }
}
registry.category("systray").add("SystrayDateWidget", {
    Component: SystrayDateWidget,
}, { sequence: 1.5 });
