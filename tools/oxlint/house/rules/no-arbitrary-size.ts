import type { ESTree } from "@oxlint/plugins"

import { defineRule } from "@oxlint/plugins"

const ARBITRARY_SIZE = /(?:^|[\s:-])[a-z][a-z-]*-\[-?[\d.]+(?:px|rem|%)\]/

export const noArbitrarySize = defineRule({
    meta: {
        type: "suggestion",
        docs: { description: "Disallow arbitrary px, rem or percentage sizes in class names." },
        messages: {
            arbitrary: "Replace this arbitrary size with a value from the scale or the theme."
        }
    },
    createOnce(context) {
        const check = (node: ESTree.Node, text: string) => {
            if (ARBITRARY_SIZE.test(text)) context.report({ node, messageId: "arbitrary" })
        }
        return {
            Literal(node) {
                check(node, String(node.value))
            },
            TemplateElement(node) {
                check(node, node.value.raw)
            }
        }
    }
})
