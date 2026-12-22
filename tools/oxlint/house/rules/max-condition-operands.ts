import type { ESTree } from "@oxlint/plugins"

import { defineRule } from "@oxlint/plugins"

const LIMIT = 3

const count = (node: ESTree.Expression): number =>
    node.type === "LogicalExpression" ? count(node.left) + count(node.right) : 1

export const maxConditionOperands = defineRule({
    meta: {
        type: "suggestion",
        docs: { description: "Limit how many checks fit in one condition." },
        messages: {
            long: "This condition has {{total}} checks and the limit is {{limit}}. Name its parts."
        }
    },
    createOnce(context) {
        const check = ({ test }: ESTree.IfStatement | ESTree.ConditionalExpression) => {
            const total = count(test)
            if (total <= LIMIT) return
            context.report({
                node: test,
                messageId: "long",
                data: { total: String(total), limit: String(LIMIT) }
            })
        }
        return { IfStatement: check, ConditionalExpression: check }
    }
})
