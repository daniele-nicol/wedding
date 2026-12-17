/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Set from a GitHub secret at build time; never commit it. */
  readonly VITE_IBAN?: string
  readonly VITE_IBAN_HOLDER?: string
  /** Mailbox that receives RSVP emails (adapter 'email'); it ends up in the built page */
  readonly VITE_RSVP_EMAIL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
