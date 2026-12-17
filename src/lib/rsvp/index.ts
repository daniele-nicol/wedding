import { isSet } from '../format.ts'
import { wedding } from '../../wedding.ts'
import { appsScriptAdapter } from './adapters/appsScript.ts'
import { devLogAdapter } from './adapters/devLog.ts'
import { matrimonioComAdapter } from './adapters/matrimonioCom.ts'
import type { RsvpAdapter } from './types.ts'

export type RsvpAdapterId = 'appsScript' | 'matrimonioCom'

/** Adapter factory: picks where replies go from `wedding.rsvp.adapter`. */
export function createRsvpAdapter(): RsvpAdapter {
  const { adapter, appsScriptUrl, matrimonioComUrl, emailTag } = wedding.rsvp
  switch (adapter) {
    case 'matrimonioCom':
      return matrimonioComAdapter(matrimonioComUrl)
    case 'appsScript':
      // While the script is not set up, `npm run dev` logs replies so the form can be tried
      return !isSet(appsScriptUrl) && import.meta.env.DEV ? devLogAdapter() : appsScriptAdapter(appsScriptUrl, emailTag)
  }
}

export type * from './types.ts'
export * from './types.ts'
