
# Bug: Multiple build configs writing to same directory causes incomplete runtime helpers

When using multiple Rolldown configs in an array that output to the same directory with `preserveModules: true`, the `_virtual/rolldown_runtime.js` file gets overwritten by each subsequent build, keeping only the runtime helpers needed by the last build.

**Reproduction:**

```javascript
export default [
  // Build 1: needs __export helper for re-exports
  defineConfig({
    input: 'src/entry1.ts',
    output: { dir: 'dist', format: 'cjs', preserveModules: true },
  }),
  
  // Build 2: needs __toESM helper, overwrites runtime
  defineConfig({
    input: 'src/entry2.ts', 
    output: { dir: 'dist', format: 'cjs', preserveModules: true },
  }),
];
```

**Result:** The final `dist/_virtual/rolldown_runtime.js` only exports `__toESM`, but `entry1.js` calls `require_rolldown_runtime.__export()` which doesn't exist.

**Error:**
```
TypeError: require_rolldown_runtime.__export is not a function
```

**Expected:** Runtime helpers should be accumulated/merged across all builds, or each build should have its own runtime file with unique names.

**Workaround:** Combine all entrypoints into a single build config.

**Version:** `rolldown@https://pkg.pr.new/rolldown@3d970e8`
