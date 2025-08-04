import { Node, mergeAttributes } from '@tiptap/core'

const PageBreak = Node.create({
  name: 'pageBreak',

  group: 'block',
  atom: true,
  selectable: false,

  parseHTML() {
    return [
      {
        tag: 'hr[data-page-break]',
      },
    ]
  },

  renderHTML({ HTMLAttributes }) {
    return ['hr', mergeAttributes(HTMLAttributes, { 'data-page-break': '' })]
  },

  addCommands() {
    return {
      insertPageBreak:
        () =>
        ({ tr, state, dispatch }) => {
          const { selection } = state
          const node = this.type.create()
          const transaction = tr.insert(selection.anchor, node)
          dispatch?.(transaction)
          return true
        },
    }
  },
})

export default PageBreak;
