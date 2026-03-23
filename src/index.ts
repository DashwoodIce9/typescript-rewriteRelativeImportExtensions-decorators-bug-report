import { loggedMethod } from "./decorator.ts";

/**
 * ❌ BUG: Any class containing at least one decorator loses `rewriteRelativeImportExtensions`
 * for ALL dynamic imports inside it.
 */
export class DecoratedClass {
    @loggedMethod
    static async withDecorator() {
        await import("./dynamic-import.ts");
    }

    static async withoutDecorator() {
        await import("./dynamic-import.ts");
    }
}

/**
 * ✅ WORKS: A class without any decorators correctly rewrites dynamic import extensions.
 */
export class NonDecoratedClass {
    static async dynamicImport() {
        await import("./dynamic-import.ts");
    }
}
