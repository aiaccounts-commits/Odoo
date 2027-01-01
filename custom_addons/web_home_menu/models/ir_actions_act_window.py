from odoo import models


class IrActionsAct_Window(models.Model):
    _inherit = 'ir.actions.act_window'

    def _compute_views(self):
        """ Drop the view types the web client cannot display.

        Enterprise modules (web_map, web_gantt, ...) may have left their view
        types on actions of a database that now runs without their code. The web
        client refuses to open such actions ("View types not defined ...").
        """
        super()._compute_views()
        known_types = self.env['ir.ui.view'].get_view_info()
        for action in self:
            action.views = [
                view for view in action.views if view[1] in known_types
            ] or [(False, 'list'), (False, 'form')]
