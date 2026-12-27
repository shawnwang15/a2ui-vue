import type { DocsCopy } from '../i18n/messages'
import type { ExampleName } from './builders'

export const CORE_EXAMPLES: readonly ExampleName[] = [
  'restaurant',
  'coffee',
  'form',
  'incremental',
  'custom',
  'theme',
]

export function exampleTitle(name: ExampleName, copy: DocsCopy): string {
  switch (name) {
    case 'restaurant':
    case 'home':
    case 'agent-lab':
      return copy.restaurant
    case 'coffee':
      return copy.coffee
    case 'form':
      return copy.form
    case 'incremental':
      return copy.incremental
    case 'custom':
      return copy.custom
    case 'theme':
      return copy.theme
    case 'getting-started':
      return copy.gettingStarted
    case 'data-lab':
      return copy.dataLab
    case 'form-lab':
      return copy.formLab
    case 'action-lab':
      return copy.actionLab
  }
}

export function exampleLead(name: ExampleName, copy: DocsCopy): string {
  switch (name) {
    case 'restaurant':
    case 'home':
    case 'agent-lab':
      return copy.restaurantLead
    case 'coffee':
      return copy.coffeeLead
    case 'form':
      return copy.formLead
    case 'incremental':
      return copy.incrementalLead
    case 'custom':
      return copy.customLead
    case 'theme':
      return copy.themeLead
    default:
      return copy.examplesLead
  }
}
