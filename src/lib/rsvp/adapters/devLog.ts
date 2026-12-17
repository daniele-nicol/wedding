import { toFields } from '../format.ts'
import type { RsvpAdapter } from '../types.ts'

/** Local development only: logs the reply instead of sending it. */
export const devLogAdapter = (): RsvpAdapter => ({
  kind: 'submit',
  id: 'devLog',
  ready: true,
  send: async (submission) => {
    console.info('[RSVP dev] not sent, payload:', toFields(submission))
    await new Promise((resolve) => setTimeout(resolve, 600))
  },
})
