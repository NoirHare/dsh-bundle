import type { Context } from "@deepseek-ai/cordis";

import type {} from "@deepseek-ai/dsh-client-locale/client";
import type {} from "@deepseek-ai/dsh-client-ui-renderer/client";

import type { LocaleKeys } from "./locale";
import { zh, en } from "./locale";

import type { DirectoryFlowSlotName } from "@deepseek-ai/dsh-client-ui-workspace/client";

import type { DirectoryPickerExtraProps } from "./DirectoryPicker";
import DirectoryPicker from "./DirectoryPicker";

declare module "@deepseek-ai/dsh-client-ui-slots/client" {
    interface LocaleNamespaceMap {
        [name]: LocaleKeys;
    }
}

export const name = "@noirhare/dsh-client-ui-directory-picker-browse";

export const inject = ["locale", "slots", "uiWorkspace"];

// Every directory-flow hole needs an occupant for its "Add workspace…" trigger to show.
const directoryFlowSlots: readonly DirectoryFlowSlotName[] = [
    "conversation.hero.workspace.directoryFlow",
    "sidebar.workspaces.directoryFlow",
    "workspace.picker.directoryFlow",
];

export const apply = (ctx: Context) => {
    ctx.effect(() => ctx.locale.register(name, { zh, en }), `${name}: locale`);

    const directoryPickerInject = (): DirectoryPickerExtraProps => ({
        list: (path?: string, signal?: AbortSignal) => ctx.uiWorkspace.listDirectory(path, signal),
        create: (path: string, name: string) => ctx.uiWorkspace.createDirectory(path, name),
    });

    for (const slot of directoryFlowSlots) {
        ctx.slots.inject(slot, () => {
            return ctx.slots.register(
                { name: slot, inject: directoryPickerInject, locale: name },
                DirectoryPicker,
            );
        });
    }
};
