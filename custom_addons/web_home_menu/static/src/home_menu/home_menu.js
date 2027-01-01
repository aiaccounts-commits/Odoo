import { Component, onMounted, proxy, signal, useListener, usePlugin } from "@odoo/owl";
import { DebugModePlugin } from "@web/core/debug_mode_plugin";
import { OfflinePlugin } from "@web/core/offline/offline_plugin";
import { useService } from "@web/core/utils/hooks";

export class HomeMenu extends Component {
    static template = "web_home_menu.HomeMenu";

    inputRef = signal.ref();
    gridRef = signal.ref();
    debugMode = usePlugin(DebugModePlugin);
    offlinePlugin = usePlugin(OfflinePlugin);

    setup() {
        this.homeMenu = useService("home_menu");
        this.menuService = useService("menu");
        this.ui = proxy(useService("ui"));
        this.state = proxy({
            query: "",
            focusedIndex: 0,
        });

        useListener(window, "keydown", this._onKeydown.bind(this));
        onMounted(() => {
            this.state.focusedIndex = 0;
        });
    }

    get apps() {
        return this.menuService
            .getApps()
            .filter((app) => Boolean(app.actionID))
            .map((app) => {
                let webIconData = app.webIconData;
                let webIconInfo = null;
                if (
                    (!webIconData || webIconData === "/web/static/img/default_icon_app.png") &&
                    app.webIcon
                ) {
                    const parts = app.webIcon.split(",");
                    if (parts.length === 2 && parts[1].includes("/")) {
                        webIconData = `/${parts[0].trim()}/${parts[1].trim()}`;
                    } else if (!webIconData) {
                        const [icon, color, bgColor] = parts;
                        webIconInfo = {
                            icon,
                            color,
                            bgColor,
                            isFa: Boolean(icon && icon.includes("fa-")),
                        };
                    }
                }
                return {
                    ...app,
                    webIconData,
                    webIconInfo,
                };
            });
    }

    get displayedApps() {
        const q = this.state.query.trim().toLowerCase();
        if (!q) {
            return this.apps;
        }
        return this.apps.filter((app) => app.name.toLowerCase().includes(q));
    }

    getAppHref(app) {
        const url = `/odoo/${app.actionPath || "action-" + app.actionID}`;
        const mode = this.debugMode.toString();
        return mode ? `${url}?debug=${mode}` : url;
    }

    isAvailable(app) {
        return (
            !this.offlinePlugin.isOffline() ||
            !app.actionID ||
            this.offlinePlugin.isAvailableOffline(app.actionID)
        );
    }

    async openApp(app) {
        if (!app || !this.isAvailable(app)) {
            return;
        }
        await this.menuService.selectMenu(app);
        if (this.homeMenu.hasBackgroundAction) {
            this.homeMenu.toggle(false);
        }
    }

    clearSearch() {
        this.state.query = "";
        this.state.focusedIndex = 0;
    }

    onSearchInput(ev) {
        this.state.query = ev.target.value;
        this.state.focusedIndex = 0;
    }

    _getColumnsCount() {
        const grid = this.gridRef();
        if (!grid) {
            return 6;
        }
        const style = window.getComputedStyle(grid);
        const cols = style.gridTemplateColumns.split(" ").filter(Boolean).length;
        return cols || 6;
    }

    _onKeydown(ev) {
        if (ev.ctrlKey || ev.metaKey || ev.altKey) {
            return;
        }
        const activeTag = document.activeElement?.tagName;
        const isInputFocused =
            document.activeElement === this.inputRef() ||
            ["INPUT", "TEXTAREA", "SELECT"].includes(activeTag) ||
            document.activeElement?.isContentEditable;

        if (ev.key === "Escape") {
            if (this.state.query) {
                ev.preventDefault();
                this.clearSearch();
            } else if (this.homeMenu.hasBackgroundAction) {
                ev.preventDefault();
                this.homeMenu.toggle(false);
            }
            return;
        }

        const apps = this.displayedApps;
        if (!apps.length) {
            return;
        }

        if (ev.key === "Enter" && !isInputFocused) {
            ev.preventDefault();
            this.openApp(apps[this.state.focusedIndex] || apps[0]);
            return;
        }

        if (ev.key === "Enter" && document.activeElement === this.inputRef()) {
            ev.preventDefault();
            this.openApp(apps[this.state.focusedIndex] || apps[0]);
            return;
        }

        const cols = this._getColumnsCount();
        let nextIndex = this.state.focusedIndex;
        if (ev.key === "ArrowRight") {
            nextIndex = Math.min(apps.length - 1, nextIndex + 1);
        } else if (ev.key === "ArrowLeft") {
            nextIndex = Math.max(0, nextIndex - 1);
        } else if (ev.key === "ArrowDown") {
            nextIndex = Math.min(apps.length - 1, nextIndex + cols);
        } else if (ev.key === "ArrowUp") {
            nextIndex = Math.max(0, nextIndex - cols);
        } else if (
            !isInputFocused &&
            ev.key.length === 1 &&
            !ev.repeat &&
            !/\s/.test(ev.key)
        ) {
            this.state.query += ev.key;
            this.state.focusedIndex = 0;
            requestAnimationFrame(() => {
                const input = this.inputRef();
                if (input) {
                    input.focus();
                }
            });
            ev.preventDefault();
            return;
        } else {
            return;
        }

        ev.preventDefault();
        this.state.focusedIndex = nextIndex;
    }
}
