/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL: string;
  readonly VITE_ALLOW_INDEXING: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare const __CV_AVAILABLE__: boolean;
