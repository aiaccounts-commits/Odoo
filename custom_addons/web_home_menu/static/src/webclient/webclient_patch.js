import { useBus, useService } from "@web/core/utils/hooks";
import { patch } from "@web/core/utils/patch";
import { render } from "@web/owl2/utils";
import { WebClient } from "@web/webclient/webclient";
import { HomeMenu } from "@web_home_menu/home_menu/home_menu";

WebClient.components = {
    ...WebClient.components,
    HomeMenu,
};

patch(WebClient.prototype, {
    setup() {
        super.setup();
        this.homeMenu = useService("home_menu");
        useBus(this.env.bus, "HOME_MENU:TOGGLED", ({ detail: isOpen }) => {
            if (isOpen) {
                this.state.fullscreen = false;
                this.title.setParts({ action: undefined });
            }
            render(this);
        });
    },

    _loadDefaultApp() {
        this.homeMenu.toggle(true);
    },
});
