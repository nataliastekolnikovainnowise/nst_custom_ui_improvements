# -*- coding: utf-8 -*-

from odoo import models, fields, api

class MailActivity(models.Model):
    _inherit = 'mail.activity'
    
    salesperson_id = fields.Many2one(
        'res.users',
        string='Salesperson',
        compute='_compute_salesperson',
        store=False
    )
    
    @api.depends('res_model', 'res_id')
    def _compute_salesperson(self):
        for activity in self:
            salesperson = False
            
            # Для Sale Order берем user_id (salesperson)
            if activity.res_model == 'sale.order' and activity.res_id:
                sale_order = self.env['sale.order'].browse(activity.res_id)
                if sale_order.exists():
                    salesperson = sale_order.user_id
            
            activity.salesperson_id = salesperson
