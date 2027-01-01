import { proxy } from "@odoo/owl";
import { registry } from "@web/core/registry";

export const homeMenuService = {
    dependencies: ["action"],
    start(env, { action }) {
        const state = proxy({
            isOpen: false,
            hasBackgroundAction: false,
        });

        function setOpen(next) {
            if (state.isOpen !== next) {
                state.isOpen = next;
                document.body.classList.toggle("o_home_menu_background", state.isOpen);
                env.bus.trigger("HOME_MENU:TOGGLED", state.isOpen);
            }
        }

        env.bus.addEventListener("ACTION_MANAGER:UI-UPDATED", ({ detail: mode }) => {
            if (mode !== "new") {
                state.hasBackgroundAction = Boolean(action.currentController);
                setOpen(false);
            }
        });

        return {
            get isOpen() {
                return state.isOpen;
            },
            get hasBackgroundAction() {
                return state.hasBackgroundAction;
            },
            toggle(force) {
                let next = typeof force === "boolean" ? force : !state.isOpen;
                if (!next && !state.hasBackgroundAction) {
                    next = true;
                }
                setOpen(next);
            },
        };
    },
};

registry.category("services").add("home_menu", homeMenuService);
