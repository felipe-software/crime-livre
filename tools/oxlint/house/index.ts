import { eslintCompatPlugin } from "@oxlint/plugins"

import { maxConditionOperands } from "./rules/max-condition-operands.ts"
import { noArbitrarySize } from "./rules/no-arbitrary-size.ts"
import { noComments } from "./rules/no-comments.ts"
import { noEqualityChain } from "./rules/no-equality-chain.ts"
import { noMapBlockJsx } from "./rules/no-map-block-jsx.ts"
import { noTryCatch } from "./rules/no-try-catch.ts"

export default eslintCompatPlugin({
    meta: { name: "house" },
    rules: {
        "max-condition-operands": maxConditionOperands,
        "no-arbitrary-size": noArbitrarySize,
        "no-comments": noComments,
        "no-equality-chain": noEqualityChain,
        "no-map-block-jsx": noMapBlockJsx,
        "no-try-catch": noTryCatch
    }
})
