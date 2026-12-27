import hello from '../../../../packages/vue-renderer/test/fixtures/hello.json'
import interactive from '../../../../packages/vue-renderer/test/fixtures/interactive.json'
import nestedVueButton from '../../../../packages/vue-renderer/test/fixtures/nested-vue-button.json'
import bookingForm from '../../../agent/restaurant_finder/examples/1.0/booking_form.json'
import confirmation from '../../../agent/restaurant_finder/examples/1.0/confirmation.json'
import singleColumnList from '../../../agent/restaurant_finder/examples/1.0/single_column_list.json'
import twoColumnList from '../../../agent/restaurant_finder/examples/1.0/two_column_list.json'
import kitchenSink from './kitchen-sink.json'

export interface Example {
  readonly title: string
  readonly group: string
  readonly description?: string
  readonly messages: unknown
}

interface OfficialExampleFile {
  readonly name?: string
  readonly description?: string
  readonly messages?: unknown
}

const SCAFFOLD_ORDER = [
  'scaffold-simple-text.json',
  'scaffold-row-layout.json',
  'scaffold-interactive-button.json',
  'scaffold-simple-login-form.json',
  'scaffold-complex-layout.json',
  'scaffold-formatted-text.json',
  'scaffold-incremental.json',
] as const

const officialModules = import.meta.glob('./official-v1/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, OfficialExampleFile>

function fileName(modulePath: string): string {
  return modulePath.substring(modulePath.lastIndexOf('/') + 1)
}

function officialRank(file: string): number {
  const index = SCAFFOLD_ORDER.indexOf(file as (typeof SCAFFOLD_ORDER)[number])
  return index === -1 ? SCAFFOLD_ORDER.length : index
}

function toOfficialExamples(): Example[] {
  return Object.entries(officialModules)
    .map(([modulePath, data]) => {
      const file = fileName(modulePath)
      const scaffold = file.startsWith('scaffold-')
      return {
        file,
        title: data.name?.trim() || file.replace(/\.json$/, ''),
        description: data.description,
        group: scaffold ? 'Official Scaffolds' : 'Official Gallery v1.0',
        messages: data,
      }
    })
    .sort((left, right) => {
      if (left.group !== right.group) {
        return left.group === 'Official Scaffolds' ? -1 : 1
      }
      const rank = officialRank(left.file) - officialRank(right.file)
      return rank !== 0 ? rank : left.file.localeCompare(right.file)
    })
    .map(({ title, description, group, messages }) => ({ title, description, group, messages }))
}

/** Static A2UI 1.0 messages: one surface per example, no agent involved. */
export const EXAMPLES: readonly Example[] = [
  ...toOfficialExamples(),
  { title: 'Kitchen sink', group: 'Components', messages: kitchenSink },
  { title: 'Nested Vue button', group: 'Components', messages: nestedVueButton },
  { title: 'Interactive form', group: 'Components', messages: interactive },
  { title: 'Hello', group: 'Components', messages: hello },
  { title: 'Restaurant list (1-column)', group: 'Restaurant finder', messages: singleColumnList },
  { title: 'Restaurant list (2-column)', group: 'Restaurant finder', messages: twoColumnList },
  { title: 'Booking form', group: 'Restaurant finder', messages: bookingForm },
  { title: 'Booking confirmation', group: 'Restaurant finder', messages: confirmation },
]
