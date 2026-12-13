const CATALOG_ID = 'https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json'

export type DemoName = keyof typeof EXAMPLES

/** One static A2UI 1.0 payload per demo. */
export const EXAMPLES = {
  hello: [
    {
      version: '1.0',
      createSurface: {
        surfaceId: 'demo-hello',
        catalogId: CATALOG_ID,
        components: [{ id: 'root', component: 'Text', text: { '@path': '/title' } }],
        dataModel: { title: 'Hello from the agent' },
      },
    },
  ],
  form: [
    {
      version: '1.0',
      createSurface: {
        surfaceId: 'demo-form',
        catalogId: CATALOG_ID,
        components: [
          { id: 'root', component: 'Column', children: ['name', 'submit'] },
          {
            id: 'name',
            component: 'TextField',
            label: 'Your name',
            value: { '@path': '/name' },
            placeholder: 'Ada Lovelace',
            '@checks': [
              {
                condition: { '@call': 'required', args: { value: { '@path': '/name' } } },
                message: 'Please tell us your name.',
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
                message: 'Please tell us your name.',
              },
            ],
          },
          { id: 'submit_label', component: 'Text', text: 'Greet me' },
        ],
        dataModel: { name: '' },
      },
    },
  ],
}

/** The surfaces a demo creates, so a page can hold several without mixing them up. */
export const SURFACE_IDS: Readonly<Record<DemoName, readonly string[]>> = {
  hello: ['demo-hello'],
  form: ['demo-form'],
}
