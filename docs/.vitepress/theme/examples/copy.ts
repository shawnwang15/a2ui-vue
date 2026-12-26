import type { DocsLocale } from '../i18n/messages'

export interface RestaurantCopy {
  readonly listTitle: string
  readonly book: string
  readonly restaurants: ReadonlyArray<{
    readonly name: string
    readonly detail: string
    readonly address: string
  }>
  readonly formTitle: (name: string) => string
  readonly partySize: string
  readonly dateTime: string
  readonly dietary: string
  readonly seating: string
  readonly window: string
  readonly bar: string
  readonly patio: string
  readonly submit: string
  readonly confirmTitle: (name: string) => string
  readonly confirmDetails: (size: string, time: string) => string
  readonly confirmDietary: (value: string) => string
  readonly confirmThanks: string
  readonly unknownTime: string
}

export const RESTAURANT_COPY: Record<DocsLocale, RestaurantCopy> = {
  zh: {
    listTitle: '今晚可以预订的餐厅',
    book: '预订',
    restaurants: [
      {
        name: '湖畔小馆',
        detail: '意式料理 · 湖景露台',
        address: '湖滨路 18 号',
      },
      {
        name: '海味小馆',
        detail: '每日新鲜海鲜',
        address: '海岸路 456 号',
      },
    ],
    formTitle: (name) => `预订 ${name}`,
    partySize: '人数',
    dateTime: '日期与时间',
    dietary: '饮食要求',
    seating: '座位',
    window: '靠窗',
    bar: '吧台',
    patio: '露台',
    submit: '提交预订',
    confirmTitle: (name) => `${name} 预订成功`,
    confirmDetails: (size, time) => `${size} 人 · ${time}`,
    confirmDietary: (value) => `饮食要求：${value || '无'}`,
    confirmThanks: '演示完成，没有实际订位。',
    unknownTime: '时间待定',
  },
  en: {
    listTitle: 'Restaurants you can book tonight',
    book: 'Book',
    restaurants: [
      {
        name: 'Lakeside',
        detail: 'Italian · Lake views',
        address: '18 Lake Road',
      },
      {
        name: "Ocean's Bounty",
        detail: 'Fresh daily seafood',
        address: '456 Shoreline Dr',
      },
    ],
    formTitle: (name) => `Book a table at ${name}`,
    partySize: 'Party size',
    dateTime: 'Date and time',
    dietary: 'Dietary requirements',
    seating: 'Seating',
    window: 'Window',
    bar: 'Bar',
    patio: 'Patio',
    submit: 'Submit reservation',
    confirmTitle: (name) => `Booking confirmed at ${name}`,
    confirmDetails: (size, time) => `${size} people · ${time}`,
    confirmDietary: (value) => `Dietary requirements: ${value || 'None'}`,
    confirmThanks: 'Demo complete. No reservation was made.',
    unknownTime: 'Time to be confirmed',
  },
}

export interface CoffeeCopy {
  readonly storeName: string
  readonly items: ReadonlyArray<{ name: string; size: string; price: number }>
  readonly subtotal: string
  readonly tax: string
  readonly total: string
  readonly purchase: string
  readonly add: string
}

export const COFFEE_COPY: Record<DocsLocale, CoffeeCopy> = {
  zh: {
    storeName: '日出咖啡',
    items: [
      { name: '燕麦拿铁', size: '大杯，加一份浓缩', price: 6.45 },
      { name: '巧克力可颂', size: '加热', price: 4.25 },
    ],
    subtotal: '小计',
    tax: '税费',
    total: '#### 合计',
    purchase: '购买',
    add: '加入购物车',
  },
  en: {
    storeName: 'Sunrise Coffee',
    items: [
      { name: 'Oat Milk Latte', size: 'Grande, Extra Shot', price: 6.45 },
      { name: 'Chocolate Croissant', size: 'Warmed', price: 4.25 },
    ],
    subtotal: 'Subtotal',
    tax: 'Tax',
    total: '#### Total',
    purchase: 'Purchase',
    add: 'Add to cart',
  },
}

export interface FormCopy {
  readonly title: string
  readonly name: string
  readonly placeholder: string
  readonly required: string
  readonly submit: string
}

export const FORM_COPY: Record<DocsLocale, FormCopy> = {
  zh: {
    title: '告诉我们怎么称呼你',
    name: '你的名字',
    placeholder: '例如：林夏',
    required: '请填写名字。',
    submit: '打个招呼',
  },
  en: {
    title: 'Tell us what to call you',
    name: 'Your name',
    placeholder: 'Ada Lovelace',
    required: 'Please tell us your name.',
    submit: 'Greet me',
  },
}

export interface IncrementalCopy {
  readonly restaurants: ReadonlyArray<{ title: string; subtitle: string; address: string }>
  readonly extra: { title: string; subtitle: string; address: string }
  readonly book: string
}

export const INCREMENTAL_COPY: Record<DocsLocale, IncrementalCopy> = {
  zh: {
    restaurants: [
      { title: '金叉餐厅', subtitle: '适合正式晚餐', address: '美食巷 123 号' },
      { title: '海味小馆', subtitle: '每日新鲜海鲜', address: '海岸路 456 号' },
      { title: '罗马披萨', subtitle: '柴火披萨', address: '那不勒斯路 789 号' },
    ],
    extra: { title: '香料之路', subtitle: '东方风味', address: '丝路街 101 号' },
    book: '立即预订',
  },
  en: {
    restaurants: [
      { title: 'The Golden Fork', subtitle: 'Fine Dining & Spirits', address: '123 Gastronomy Lane' },
      { title: "Ocean's Bounty", subtitle: 'Fresh Daily Seafood', address: '456 Shoreline Dr' },
      { title: 'Pizzeria Roma', subtitle: 'Authentic Wood-Fired Pizza', address: '789 Napoli Way' },
    ],
    extra: { title: 'Spice Route', subtitle: 'Exotic Flavors from the East', address: '101 Silk Road St' },
    book: 'Book now',
  },
}
