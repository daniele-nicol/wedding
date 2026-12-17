import { isSet } from '../../format.ts'
import { toFields } from '../format.ts'
import type { RsvpAdapter } from '../types.ts'

/**
 * Google Apps Script web app (see docs/setup.md): appends a row to the Google Sheet
 * and emails the reply to your mailbox with `tag` in the subject, ready for a filter.
 * The email address lives in the script, never in this public repo.
 */
export const appsScriptAdapter = (url: string, tag: string): RsvpAdapter => ({
  kind: 'submit',
  id: 'appsScript',
  ready: isSet(url),
  send: async (submission) => {
    const body = new URLSearchParams({ ...toFields(submission), tag, company: submission.honeypot })
    // Apps Script sends no CORS headers: the response is opaque, a resolved fetch means it was delivered.
    await fetch(url, { method: 'POST', mode: 'no-cors', body })
  },
})
