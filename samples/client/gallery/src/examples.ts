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
  readonly messages: unknown
}

/** Static A2UI 1.0 messages: one surface per example, no agent involved. */
export const EXAMPLES: readonly Example[] = [
  { title: 'Kitchen sink', group: 'Components', messages: kitchenSink },
  { title: 'Nested Vue button', group: 'Components', messages: nestedVueButton },
  { title: 'Interactive form', group: 'Components', messages: interactive },
  { title: 'Hello', group: 'Components', messages: hello },
  { title: 'Restaurant list (1-column)', group: 'Restaurant finder', messages: singleColumnList },
  { title: 'Restaurant list (2-column)', group: 'Restaurant finder', messages: twoColumnList },
  { title: 'Booking form', group: 'Restaurant finder', messages: bookingForm },
  { title: 'Booking confirmation', group: 'Restaurant finder', messages: confirmation },
]
