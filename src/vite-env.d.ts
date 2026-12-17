/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Set from a GitHub secret at build time; never commit it. */
  readonly VITE_IBAN?: string
  readonly VITE_IBAN_HOLDER?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
