// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { A2uiClient } from '../src/core/client'
import {
  bookingFormMessages,
  confirmationMessages,
  exampleMessages,
  type ExampleName,
} from '../../../docs/.vitepress/theme/examples/builders'

const NAMES: ExampleName[] = [
  'home',
  'getting-started',
  'restaurant',
  'coffee',
  'form',
  'incremental',
  'custom',
  'theme',
  'data-lab',
  'form-lab',
  'action-lab',
  'agent-lab',
]

describe('docs example messages', () => {
  it.each(NAMES)('accepts %s in both locales', (name) => {
    for (const locale of ['zh', 'en'] as const) {
      const client = new A2uiClient()
      const rejected = client.processMessages(exampleMessages(name, locale) as never)
      expect(rejected, `${name} ${locale}`).toEqual([])
      expect(client.getSurfaces().size).toBeGreaterThan(0)
      client.dispose()
    }
  })

  it('accepts the simulated booking round trip', () => {
    const client = new A2uiClient()
    expect(client.processMessages(exampleMessages('restaurant', 'zh') as never)).toEqual([])
    expect(
      client.processMessages(
        bookingFormMessages('zh', {
          restaurantName: '金叉餐厅',
          address: '美食巷 123 号',
        }) as never,
      ),
    ).toEqual([])
    expect(client.getSurface('booking-form')).toBeTruthy()
    expect(
      client.processMessages(
        confirmationMessages('zh', {
          restaurantName: '金叉餐厅',
          partySize: '2',
          reservationTime: '19:00',
          dietary: '',
          seating: 'patio',
        }) as never,
      ),
    ).toEqual([])
    expect(client.getSurface('confirmation')).toBeTruthy()
    expect(client.getSurface('confirmation')?.dataModel.get('/bookingDetails')).toContain('露台')
    client.dispose()
  })
})
