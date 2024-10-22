/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SEKRET_KEY: string;
  readonly VITE_APOLLO_SERVER_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;  
}