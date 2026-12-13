import hello from '../../../../packages/vue-renderer/test/fixtures/hello.json'
import interactive from '../../../../packages/vue-renderer/test/fixtures/interactive.json'
import nestedVueButton from '../../../../packages/vue-renderer/test/fixtures/nested-vue-button.json'
import bookingForm from '../../../agent/restaurant_finder/examples/1.0/booking-form.json'
import restaurantDetail from '../../../agent/restaurant_finder/examples/1.0/restaurant-detail.json'
import restaurantList from '../../../agent/restaurant_finder/examples/1.0/restaurant-list.json'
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
  { title: 'Restaurant list', group: 'Restaurant finder', messages: restaurantList },
  { title: 'Restaurant detail', group: 'Restaurant finder', messages: restaurantDetail },
  { title: 'Booking form', group: 'Restaurant finder', messages: bookingForm },
]
