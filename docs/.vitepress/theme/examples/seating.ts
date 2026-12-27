import type { DocsLocale } from '../i18n/messages'
import { CATALOG_ID } from '../runtime/messages'

export function seatingMessage(locale: DocsLocale) {
  const zh = locale === 'zh'
  return {
    version: '1.0' as const,
    createSurface: {
      surfaceId: 'dinner',
      catalogId: CATALOG_ID,
      components: [
        { id: 'root', component: 'Column', children: ['summary', 'seat', 'confirm'] },
        {
          id: 'summary',
          component: 'Row',
          children: ['title', 'details'],
          justify: 'spaceBetween',
          align: 'center',
        },
        { id: 'title', component: 'Text', text: { '@path': '/restaurant' } },
        {
          id: 'details',
          component: 'Text',
          variant: 'caption',
          text: {
            '@call': 'formatString',
            args: { value: zh ? '今晚 ${/time} · ${/guests} 位' : '${/time} · ${/guests} guests' },
          },
        },
        {
          id: 'seat',
          component: 'ChoicePicker',
          variant: 'mutuallyExclusive',
          displayStyle: 'chips',
          label: zh ? '座位偏好' : 'Seating preference',
          options: [
            { value: 'window', label: zh ? '靠窗' : 'Window' },
            { value: 'patio', label: zh ? '露台' : 'Patio' },
            { value: 'bar', label: zh ? '吧台' : 'Bar' },
          ],
          value: { '@path': '/seating' },
        },
        {
          id: 'confirm',
          component: 'Button',
          child: 'label',
          variant: 'primary',
          action: { event: { name: 'submit_booking', context: { seating: { '@path': '/seating' } } } },
        },
        { id: 'label', component: 'Text', text: zh ? '确认订位' : 'Reserve a table' },
      ],
      dataModel: { restaurant: zh ? '湖畔小馆' : 'Lakeside', time: '19:00', guests: 2, seating: ['window'] },
    },
  }
}
