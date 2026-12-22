import type { ESTree } from "@oxlint/plugins"

import { defineRule } from "@oxlint/plugins"

const METHODS = ["map", "flatMap"]
const JSX_TYPES = ["JSXElement", "JSXFragment"]

function returnsJsx(callback: ESTree.Argument | undefined) {
    if (callback?.type !== "ArrowFunctionExpression" && callback?.type !== "FunctionExpression")
        return false
    if (callback.body?.type !== "BlockStatement") return false
    return callback.body.body.some(
        (statement) =>
            statement.type === "ReturnStatement" &&
            JSX_TYPES.includes(statement.argument?.type ?? "")
    )
}

export const noMapBlockJsx = defineRule({
    meta: {
        type: "suggestion",
        docs: { description: "Disallow logic inside a map that builds JSX." },
        messages: { block: "This list item has its own logic. Move it to a component." }
    },
    createOnce(context) {
        return {
            CallExpression(node) {
                const { callee } = node
                if (callee.type !== "MemberExpression" || callee.property.type !== "Identifier")
                    return
                if (METHODS.includes(callee.property.name) && returnsJsx(node.arguments[0]))
                    context.report({ node, messageId: "block" })
            }
        }
    }
})
