import { isSet } from '../../format.ts'
import { mailBody, mailSubject } from '../format.ts'
import type { RsvpAdapter } from '../types.ts'

export const mailtoUrl = (to: string, subject: string, body: string): string =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

/**
 * No server needed: opens the guest's mail app with the reply already written,
 * addressed to `to`, with `tag` in the subject (ready for a mail filter).
 * The guest still has to press Send. `to` comes from VITE_RSVP_EMAIL, never from the repo.
 */
export const emailAdapter = (to: string, tag: string): RsvpAdapter => ({
  kind: 'submit',
  id: 'email',
  ready: isSet(to),
  opensMailApp: true,
  send: async (submission) => {
    if (submission.honeypot) return
    // A link click (still inside the guest's tap) opens the mail app reliably on phones and desktops
    const link = document.createElement('a')
    link.href = mailtoUrl(to, mailSubject(submission, tag), mailBody(submission))
    link.click()
  },
})
