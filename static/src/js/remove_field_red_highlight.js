/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { FormController } from "@web/views/form/form_controller";
import { Field } from "@web/views/fields/field";

// ============================================
// ПАТЧ 1: FormController - убираем красный текст у STRING полей
// ============================================
patch(FormController.prototype, {
    
    async beforeExecuteActionButton(clickParams) {
        const result = await super.beforeExecuteActionButton(...arguments);
        this._removeStringFieldRedText();
        return result;
    },
    
    async saveButtonClicked(params) {
        const result = await super.saveButtonClicked(...arguments);
        this._removeStringFieldRedText();
        return result;
    },

    _removeStringFieldRedText() {
        // Убираем красный цвет ТОЛЬКО с текста STRING полей
        // Заливка (background) остается!
        setTimeout(() => {
            // Находим все invalid поля
            const invalidFields = document.querySelectorAll('.o_field_invalid');
            
            invalidFields.forEach(fieldEl => {
                // Проверяем, это ли char/text поле (string поле)
                const isStringField = fieldEl.classList.contains('o_field_char') || 
                                     fieldEl.classList.contains('o_field_text') ||
                                     fieldEl.querySelector('input[type="text"]') !== null ||
                                     fieldEl.querySelector('textarea') !== null;
                
                if (isStringField) {
                    // Для STRING полей: убираем красный цвет текста, но оставляем фон
                    const inputs = fieldEl.querySelectorAll('input, textarea');
                    inputs.forEach(input => {
                        // Убираем красную border
                        input.style.borderColor = '';
                        input.style.color = ''; // Убираем красный цвет текста
                    });
                    
                    // НЕ убираем класс o_field_invalid - фон остается
                }
            });

            // Убираем красный цвет с лейблов STRING полей
            document.querySelectorAll('.o_field_char.o_field_invalid label, .o_field_text.o_field_invalid label').forEach(label => {
                label.style.color = '';
                label.classList.remove('text-danger');
            });
        }, 100);
    }
});

// ============================================
// ПАТЧ 2: Field компонент - корректировка стилей для string полей
// ============================================
patch(Field.prototype, {
    
    setup() {
        super.setup(...arguments);
        
        if (this.props.record) {
            const originalOnChange = this.props.record.onChange;
            
            this.props.record.onChange = (...args) => {
                if (originalOnChange) {
                    originalOnChange.apply(this.props.record, args);
                }
                
                // Для string полей убираем красный цвет текста
                setTimeout(() => {
                    const el = this.__owl__?.bdom?.el;
                    if (el) {
                        const isStringField = el.classList.contains('o_field_char') || 
                                             el.classList.contains('o_field_text');
                        
                        if (isStringField && el.classList.contains('o_field_invalid')) {
                            const inputs = el.querySelectorAll('input, textarea');
                            inputs.forEach(input => {
                                input.style.borderColor = '';
                                input.style.color = '';
                            });
                        }
                    }
                }, 50);
            };
        }
    }
});

console.log("✅ Remove Field Red Highlight loaded - string fields only");
