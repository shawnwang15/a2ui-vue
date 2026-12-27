import { Comment, defineComponent, h, type PropType } from 'vue'
import type { NodeState } from '@a2ui/web_core'

export type A2uiFallbackState = NodeState | 'unrenderable'

/**
 * Stands in for a node that cannot be rendered yet, or at all, so it keeps its
 * place in the tree: a component still on its way (`pending`), a type no catalog
 * defines (`unknown-type`), a reference that repeats an ancestor (`cyclic`), or
 * an implementation without an element in this environment, such as SSR.
 *
 * The node resolver already reports the last three to the agent as renderer
 * errors; this only keeps the DOM quiet.
 */
export const A2uiNodeFallback = defineComponent({
  name: 'A2uiNodeFallback',
  props: {
    state: {
      type: String as PropType<A2uiFallbackState>,
      required: true,
    },
  },
  setup(props) {
    return () => h(Comment, `a2ui:${props.state}`)
  },
})
