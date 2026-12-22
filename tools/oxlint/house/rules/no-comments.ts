import type { Comment, ESTree } from "@oxlint/plugins"

import { defineRule } from "@oxlint/plugins"

const ALLOWED = [
    /^\s*SAFETY\s*:/,
    /^\s*(?:oxlint|eslint)-(?:disable|enable)\b/,
    /^\s*@ts-(?:expect-error|ignore|nocheck|check)\b/,
    /^\/\s*<reference\b/
]

type Span = Pick<Comment, "start" | "end">

const isAllowed = ({ value }: Comment) => ALLOWED.some((pattern) => pattern.test(value))

function findRange(text: string, { start, end }: Span): [number, number] {
    const lineStart = text.lastIndexOf("\n", start - 1) + 1
    const lineBreak = text.indexOf("\n", end)
    const lineEnd = lineBreak === -1 ? text.length : lineBreak
    const before = text.slice(lineStart, start)
    if (text.slice(end, lineEnd).trim()) return [start, end]
    if (before.trim()) return [lineStart + before.trimEnd().length, end]
    return [lineStart, Math.min(lineEnd + 1, text.length)]
}

export const noComments = defineRule({
    meta: {
        type: "suggestion",
        fixable: "code",
        docs: { description: "Disallow comments." },
        messages: {
            comment:
                "Remove this comment and say it with a name or a type. Only SAFETY notes and tool directives stay."
        }
    },
    createOnce(context) {
        let emptyContainers: ESTree.JSXExpressionContainer[] = []
        const containerOf = ({ start, end }: Comment) =>
            emptyContainers.find((container) => container.start < start && end < container.end)
        return {
            Program() {
                emptyContainers = []
            },
            JSXExpressionContainer(node) {
                if (node.expression.type === "JSXEmptyExpression") emptyContainers.push(node)
            },
            "Program:exit"() {
                const { text } = context.sourceCode
                for (const comment of context.sourceCode.getAllComments()) {
                    if (isAllowed(comment)) continue
                    context.report({
                        loc: comment.loc,
                        messageId: "comment",
                        fix: (fixer) =>
                            fixer.removeRange(findRange(text, containerOf(comment) ?? comment))
                    })
                }
            }
        }
    }
})
