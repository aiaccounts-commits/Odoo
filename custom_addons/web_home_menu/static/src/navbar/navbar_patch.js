import { NavBar } from "@web/webclient/navbar/navbar";
import { useBus, useService } from "@web/core/utils/hooks";
import { patch } from "@web/core/utils/patch";
import { render } from "@web/owl2/utils";

patch(NavBar.prototype, {
    setup() {
        super.setup();
        this.homeMenu = useService("home_menu");
        useBus(this.env.bus, "HOME_MENU:TOGGLED", () => render(this));
    },

    get currentAppSections() {
        if (this.homeMenu?.isOpen) {
            return [];
        }
        return super.currentAppSections;
    },

    set currentAppSections(_) {},

    onToggleHomeMenu() {
        this.homeMenu.toggle();
    },

    onAllAppsBtnClick() {
        this._closeAppMenuSidebar();
        this.homeMenu.toggle(true);
    },
});
