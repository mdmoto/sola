/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PRECHECK_WEBHOOK_URL?: string;
  readonly VITE_LINE_OA_ADD_URL?: string;
  readonly VITE_LINE_OA_QR_URL?: string;
  readonly VITE_LINE_OA_HANDLE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
