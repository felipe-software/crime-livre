import type { ESTree } from "@oxlint/plugins"

import { defineRule } from "@oxlint/plugins"

const MIN_COMPARISONS = 3
const COMPARATORS = new Map([
    ["||", "==="],
    ["&&", "!=="]
])

export const noEqualityChain = defineRule({
    meta: {
        type: "suggestion",
        docs: { description: "Disallow comparing one value with three or more literals in a row." },
        messages: { chain: "Replace these comparisons with a named list and `.includes()`." }
    },
    createOnce(context) {
        const listCompared = (node: ESTree.Expression, joiner: string): string[] => {
            if (node.type === "LogicalExpression" && node.operator === joiner)
                return [...listCompared(node.left, joiner), ...listCompared(node.right, joiner)]
            const compares =
                node.type === "BinaryExpression" && node.operator === COMPARATORS.get(joiner)
            return compares && node.right.type === "Literal"
                ? [context.sourceCode.getText(node.left)]
                : []
        }
        return {
            LogicalExpression(node) {
                const { parent, operator } = node
                if (parent.type === "LogicalExpression" && parent.operator === operator) return
                const groups = Map.groupBy(listCompared(node, operator), (value) => value)
                if ([...groups.values()].some(({ length }) => length >= MIN_COMPARISONS))
                    context.report({ node, messageId: "chain" })
            }
        }
    }
})
