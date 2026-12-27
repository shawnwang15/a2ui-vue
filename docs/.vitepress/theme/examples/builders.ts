import coffeeOrder from '../../../../samples/client/gallery/src/official-v1/coffee-order.json'
import incremental from '../../../../samples/client/gallery/src/official-v1/scaffold-incremental.json'
import { CATALOG_ID, cloneJson, messageList } from '../runtime/messages'
import type { DocsLocale } from '../i18n/messages'
import { seatingMessage } from './seating'
import { COFFEE_COPY, FORM_COPY, INCREMENTAL_COPY, RESTAURANT_COPY, type RestaurantCopy } from './copy'

export type ExampleName =
  | 'home'
  | 'getting-started'
  | 'restaurant'
  | 'coffee'
  | 'form'
  | 'incremental'
  | 'custom'
  | 'theme'
  | 'data-lab'
  | 'form-lab'
  | 'action-lab'
  | 'agent-lab'

function restaurantList(locale: DocsLocale) {
  const copy = RESTAURANT_COPY[locale]
  return [
    {
      version: '1.0',
      createSurface: {
        surfaceId: 'booking',
        catalogId: CATALOG_ID,
        sendDataModel: true,
      },
    },
    {
      version: '1.0',
      updateComponents: {
        surfaceId: 'booking',
        components: [
          { id: 'root', component: 'Column', children: ['title_heading', 'item_list'] },
          { id: 'title_heading', component: 'Text', text: { '@path': '/title' } },
          {
            id: 'item_list',
            component: 'List',
            direction: 'vertical',
            children: { componentId: 'item_card_template', path: '/items' },
          },
          { id: 'item_card_template', component: 'Card', child: 'card_layout' },
          {
            id: 'card_layout',
            component: 'Row',
            children: ['info', 'template_book_button'],
            justify: 'spaceBetween',
            align: 'center',
          },
          { id: 'info', component: 'Column', children: ['template_name', 'template_detail'] },
          { id: 'template_name', component: 'Text', text: { '@path': 'name' } },
          { id: 'template_detail', component: 'Text', text: { '@path': 'detail' }, variant: 'caption' },
          {
            id: 'template_book_button',
            component: 'Button',
            child: 'book_now_text',
            variant: 'primary',
            action: {
              event: {
                name: 'book_restaurant',
                context: {
                  restaurantName: { '@path': 'name' },
                  address: { '@path': 'address' },
                },
              },
            },
          },
          { id: 'book_now_text', component: 'Text', text: copy.book },
        ],
      },
    },
    {
      version: '1.0',
      updateDataModel: {
        surfaceId: 'booking',
        path: '/',
        value: {
          title: copy.listTitle,
          items: copy.restaurants.map((item) => ({
            name: item.name,
            detail: item.detail,
            address: item.address,
          })),
        },
      },
    },
  ]
}

export function bookingFormMessages(locale: DocsLocale, restaurant: { restaurantName: string; address: string }) {
  const copy = RESTAURANT_COPY[locale]
  return [
    { version: '1.0', deleteSurface: { surfaceId: 'booking' } },
    {
      version: '1.0',
      createSurface: {
        surfaceId: 'booking-form',
        catalogId: CATALOG_ID,
        sendDataModel: true,
      },
    },
    {
      version: '1.0',
      updateComponents: {
        surfaceId: 'booking-form',
        components: [
          {
            id: 'root',
            component: 'Column',
            children: [
              'booking_title',
              'restaurant_address',
              'party_size_field',
              'datetime_field',
              'seating_picker',
              'dietary_field',
              'submit_button',
            ],
          },
          { id: 'booking_title', component: 'Text', text: { '@path': '/title' } },
          { id: 'restaurant_address', component: 'Text', text: { '@path': '/address' }, variant: 'caption' },
          {
            id: 'party_size_field',
            component: 'TextField',
            label: copy.partySize,
            value: { '@path': '/partySize' },
            variant: 'number',
          },
          {
            id: 'datetime_field',
            component: 'DateTimeInput',
            label: copy.dateTime,
            value: { '@path': '/reservationTime' },
            enableDate: true,
            enableTime: true,
          },
          {
            id: 'seating_picker',
            component: 'ChoicePicker',
            label: copy.seating,
            options: [
              { value: 'window', label: copy.window },
              { value: 'bar', label: copy.bar },
              { value: 'patio', label: copy.patio },
            ],
            value: { '@path': '/seating' },
            variant: 'mutuallyExclusive',
            displayStyle: 'chips',
          },
          {
            id: 'dietary_field',
            component: 'TextField',
            label: copy.dietary,
            value: { '@path': '/dietary' },
          },
          {
            id: 'submit_button',
            component: 'Button',
            child: 'submit_reservation_text',
            variant: 'primary',
            action: {
              event: {
                name: 'submit_booking',
                context: {
                  restaurantName: { '@path': '/restaurantName' },
                  partySize: { '@path': '/partySize' },
                  reservationTime: { '@path': '/reservationTime' },
                  dietary: { '@path': '/dietary' },
                  seating: { '@path': '/seating' },
                },
              },
            },
          },
          { id: 'submit_reservation_text', component: 'Text', text: copy.submit },
        ],
      },
    },
    {
      version: '1.0',
      updateDataModel: {
        surfaceId: 'booking-form',
        path: '/',
        value: {
          title: copy.formTitle(restaurant.restaurantName),
          address: restaurant.address,
          restaurantName: restaurant.restaurantName,
          partySize: '2',
          reservationTime: '',
          dietary: '',
          seating: ['window'],
        },
      },
    },
  ]
}

export function confirmationMessages(
  locale: DocsLocale,
  booking: {
    restaurantName: string
    partySize: string
    reservationTime: string
    dietary: string
    seating?: string
  },
) {
  const copy = RESTAURANT_COPY[locale]
  const time = booking.reservationTime || copy.unknownTime
  return [
    { version: '1.0', deleteSurface: { surfaceId: 'booking-form' } },
    {
      version: '1.0',
      createSurface: {
        surfaceId: 'confirmation',
        catalogId: CATALOG_ID,
      },
    },
    {
      version: '1.0',
      updateComponents: {
        surfaceId: 'confirmation',
        components: [
          { id: 'root', component: 'Card', child: 'confirmation_column' },
          {
            id: 'confirmation_column',
            component: 'Column',
            children: ['confirm_title', 'divider1', 'confirm_details', 'confirm_dietary', 'confirm_text'],
          },
          { id: 'confirm_title', component: 'Text', text: { '@path': '/title' } },
          { id: 'confirm_details', component: 'Text', text: { '@path': '/bookingDetails' } },
          { id: 'confirm_dietary', component: 'Text', text: { '@path': '/dietaryRequirements' } },
          { id: 'confirm_text', component: 'Text', text: copy.confirmThanks },
          { id: 'divider1', component: 'Divider' },
        ],
      },
    },
    {
      version: '1.0',
      updateDataModel: {
        surfaceId: 'confirmation',
        path: '/',
        value: {
          title: copy.confirmTitle(booking.restaurantName),
          bookingDetails: [
            copy.confirmDetails(booking.partySize || '2', time),
            copy.seating +
              ': ' +
              (booking.seating === 'bar' ? copy.bar : booking.seating === 'patio' ? copy.patio : copy.window),
          ].join(' · '),
          dietaryRequirements: copy.confirmDietary(booking.dietary),
        },
      },
    },
  ]
}

function gettingStarted(locale: DocsLocale) {
  const copy = RESTAURANT_COPY[locale]
  const restaurant = copy.restaurants[0]!
  return [
    {
      version: '1.0',
      createSurface: {
        surfaceId: 'dinner',
        catalogId: CATALOG_ID,
        components: [
          { id: 'root', component: 'Card', child: 'column' },
          { id: 'column', component: 'Column', children: ['name', 'book'] },
          { id: 'name', component: 'Text', text: { '@path': '/name' } },
          {
            id: 'book',
            component: 'Button',
            child: 'book_label',
            variant: 'primary',
            action: {
              event: {
                name: 'book_restaurant',
                context: { restaurantName: { '@path': '/name' } },
              },
            },
          },
          { id: 'book_label', component: 'Text', text: copy.book },
        ],
        dataModel: {
          name: restaurant.name,
        },
      },
    },
  ]
}

function dataLab(locale: DocsLocale) {
  const copy = RESTAURANT_COPY[locale]
  const restaurant = copy.restaurants[0]!
  return [
    {
      version: '1.0',
      createSurface: {
        surfaceId: 'data-lab',
        catalogId: CATALOG_ID,
        sendDataModel: true,
        components: [
          { id: 'root', component: 'Column', children: ['name_field', 'preview'] },
          {
            id: 'name_field',
            component: 'TextField',
            label: locale === 'zh' ? '餐厅名称' : 'Restaurant name',
            value: { '@path': '/name' },
          },
          { id: 'preview', component: 'Text', text: { '@path': '/name' } },
        ],
        dataModel: { name: restaurant.name },
      },
    },
  ]
}

function formMessages(locale: DocsLocale) {
  const copy = FORM_COPY[locale]
  return [
    {
      version: '1.0',
      createSurface: {
        surfaceId: 'form',
        catalogId: CATALOG_ID,
        sendDataModel: true,
        components: [
          { id: 'root', component: 'Column', children: ['title', 'name', 'submit'] },
          { id: 'title', component: 'Text', text: copy.title },
          {
            id: 'name',
            component: 'TextField',
            label: copy.name,
            value: { '@path': '/name' },
            placeholder: copy.placeholder,
            '@checks': [
              {
                condition: { '@call': 'required', args: { value: { '@path': '/name' } } },
                message: copy.required,
              },
            ],
          },
          {
            id: 'submit',
            component: 'Button',
            child: 'submit_label',
            variant: 'primary',
            action: { event: { name: 'greet', context: { name: { '@path': '/name' } } } },
            '@checks': [
              {
                condition: { '@call': 'required', args: { value: { '@path': '/name' } } },
                message: copy.required,
              },
            ],
          },
          { id: 'submit_label', component: 'Text', text: copy.submit },
        ],
        dataModel: { name: '' },
      },
    },
  ]
}

function bookingFormLab(locale: DocsLocale) {
  const copy = RESTAURANT_COPY[locale]
  const restaurant = copy.restaurants[0]!
  return bookingFormMessages(locale, {
    restaurantName: restaurant.name,
    address: restaurant.address,
  }).filter((message) => !('deleteSurface' in message))
}

function localizeCoffee(locale: DocsLocale) {
  const copy = COFFEE_COPY[locale]
  const messages = cloneJson(messageList(coffeeOrder))
  for (const message of messages) {
    if (!message || typeof message !== 'object') {
      continue
    }
    const record = message as Record<string, unknown>
    const update = record.updateComponents as { components?: Array<Record<string, unknown>> } | undefined
    if (update?.components) {
      for (const component of update.components) {
        if (component.id === 'subtotal_label') component.text = copy.subtotal
        if (component.id === 'tax_label') component.text = copy.tax
        if (component.id === 'total_label') component.text = copy.total
        if (component.id === 'purchase_btn_text') component.text = copy.purchase
        if (component.id === 'add_btn_text') component.text = copy.add
      }
    }
    const data = record.updateDataModel as { value?: Record<string, unknown> } | undefined
    if (data?.value) {
      data.value.storeName = copy.storeName
      data.value.items = copy.items
    }
  }
  return messages
}

function localizeIncremental(locale: DocsLocale) {
  const copy = INCREMENTAL_COPY[locale]
  const messages = cloneJson(messageList(incremental))
  for (const message of messages) {
    if (!message || typeof message !== 'object') {
      continue
    }
    const record = message as Record<string, unknown>
    const data = record.updateDataModel as { path?: string; value?: unknown } | undefined
    if (data?.path === '/' && data.value && typeof data.value === 'object') {
      ;(data.value as { restaurants: unknown }).restaurants = copy.restaurants
    }
    if (data?.path === '/restaurants/3') {
      data.value = copy.extra
    }
    const update = record.updateComponents as { components?: Array<Record<string, unknown>> } | undefined
    if (update?.components) {
      for (const component of update.components) {
        if (component.id === 'rc_button_label') component.text = copy.book
      }
    }
  }
  return messages
}

export function exampleMessages(name: ExampleName, locale: DocsLocale): unknown[] {
  switch (name) {
    case 'home':
      return [seatingMessage(locale)]
    case 'restaurant':
    case 'agent-lab':
      return restaurantList(locale)
    case 'custom':
    case 'theme':
      return formMessages(locale)
    case 'getting-started':
      return gettingStarted(locale)
    case 'coffee':
      return localizeCoffee(locale)
    case 'form':
      return formMessages(locale)
    case 'incremental':
      return localizeIncremental(locale)
    case 'data-lab':
      return dataLab(locale)
    case 'form-lab':
      return bookingFormLab(locale)
    case 'action-lab':
      return bookingFormLab(locale)
  }
}

export function officialCoffeeMessages(): unknown[] {
  return messageList(coffeeOrder)
}

export function officialIncrementalMessages(): unknown[] {
  return messageList(incremental)
}

export function restaurantCopy(locale: DocsLocale): RestaurantCopy {
  return RESTAURANT_COPY[locale]
}
