import { defineRule } from "@oxlint/plugins"

export const noTryCatch = defineRule({
    meta: {
        type: "suggestion",
        docs: { description: "Disallow scattered try/catch; try/finally stays available." },
        messages: { scattered: "Use `attempt` from `@lib/attempt` instead of this `try/catch`." }
    },
    createOnce(context) {
        return {
            TryStatement(node) {
                if (node.handler) context.report({ node, messageId: "scattered" })
            }
        }
    }
})
