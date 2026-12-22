import { defineConfig } from "oxlint"

export default defineConfig({
    ignorePatterns: [
        "**/.next",
        "data/**",
        "map/**",
        "public/**",
        "next-env.d.ts",
        "tools/oxlint/anti-slop/**"
    ],
    plugins: ["eslint", "typescript", "oxc", "unicorn", "import", "node", "react", "nextjs"],
    jsPlugins: [
        { name: "anti-slop", specifier: "./tools/oxlint/anti-slop/index.ts" },
        { name: "house", specifier: "./tools/oxlint/house/index.ts" }
    ],
    categories: { correctness: "error" },
    env: { builtin: true },
    rules: {
        "max-depth": ["error", 3],
        "max-lines": ["error", { max: 250 }],
        "max-lines-per-function": ["error", { max: 100, skipBlankLines: true, skipComments: true }],
        "max-params": ["error", { max: 4 }],
        "no-nested-ternary": "error",
        "no-void": "error",
        "node/no-process-env": "error",
        "react/no-multi-comp": "error",
        "react/rules-of-hooks": "error",
        "typescript/no-explicit-any": "error",
        "typescript/no-non-null-assertion": "error",
        "unicorn/no-useless-undefined": ["error", { checkArguments: false }],
        "house/max-condition-operands": "error",
        "house/no-arbitrary-size": "error",
        "house/no-comments": "error",
        "house/no-equality-chain": "error",
        "house/no-map-block-jsx": "error",
        "house/no-try-catch": "error",
        "anti-slop/no-chained-type-assertions": "error",
        "anti-slop/no-conditional-empty-object-spread": "error",
        "anti-slop/no-known-value-widening": "error",
        "anti-slop/no-module-mocking": "error",
        "anti-slop/no-object-parameters": "error",
        "anti-slop/no-reflect-apply": "error",
        "anti-slop/no-reflect-get": "error",
        "anti-slop/no-runtime-typeof": "error",
        "anti-slop/no-shape-in-symbol-names": "error",
        "anti-slop/no-unknown-parameters": "error",
        "anti-slop/no-unknown-returns": "error",
        "anti-slop/no-unknown-type-aliases": "error",
        "anti-slop/no-unsafe-dictionary-type": "error",
        "anti-slop/no-widen-then-assert": "error",
        "anti-slop/require-safety-comment-for-type-assertion": "error"
    },
    overrides: [
        { files: ["lib/attempt.ts"], rules: { "house/no-try-catch": "off" } },
        { files: ["tools/**"], rules: { "max-lines-per-function": "off" } },
        {
            files: ["components/ui/**"],
            rules: {
                "max-lines": "off",
                "react/no-multi-comp": "off",
                "house/no-arbitrary-size": "off",
                "anti-slop/require-safety-comment-for-type-assertion": "off"
            }
        }
    ]
})
