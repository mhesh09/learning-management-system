// src/vite-env.d.ts

/// <reference types="vite/client" />

interface ImportMetaEnv {
    VITE_API_URL: string;
    VITE_APP_NAME: string;
    // Add other environment variables here
  }
  
  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }
  