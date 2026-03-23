# TypeScript Bug: `rewriteRelativeImportExtensions` fails for all dynamic imports inside a class with decorators

## Bug Summary

When `rewriteRelativeImportExtensions` is enabled, TypeScript correctly rewrites `.ts` extensions to `.js` in dynamic `import()` expressions. However, if a class contains **any** TC39 Stage 3 decorator, **all** dynamic imports inside that class (even in non-decorated methods), stop being rewritten. The `.ts` extension is emitted as-is in the output `.js` file.

## Reproduction Steps

```bash
# 1. Install dependencies
npm install

# 2. Transpile
npm run tsc

# 3. Inspect the output
cat dist/index.js
```

## Expected vs Actual

In `dist/index.js`, look at the three methods across two classes:

| Class / Method                      | Dynamic Import in Output        | Status |
| ----------------------------------- | ------------------------------- | ------ |
| `DecoratedClass.withDecorator()`    | `import("./dynamic-import.ts")` | ❌ Bug |
| `DecoratedClass.withoutDecorator()` | `import("./dynamic-import.ts")` | ❌ Bug |
| `NonDecoratedClass.dynamicImport()` | `import("./dynamic-import.js")` | ✅ OK  |

All three methods should emit `import("./dynamic-import.js")`.

Note that the top-level static import `import { loggedMethod } from "./decorator.ts"` **is** correctly rewritten to `./decorator.js`, so the issue is specific to dynamic imports inside decorator-bearing classes.

## Environment

- TypeScript: 5.9.3
- Node.js: LTS (v24.14.0 at the time of writing)
- `tsconfig.json` key settings: `rewriteRelativeImportExtensions: true`, no `experimentalDecorators`
