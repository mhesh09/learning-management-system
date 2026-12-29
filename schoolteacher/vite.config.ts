import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
//   resolve: {
//     alias: {
//       '@': path.resolve(__dirname, './src'),
//     },
//   },
//   build: {
//     outDir: 'dist',
//   },
    define: {
        'process.env': process.env,
            },
  server: {
    proxy: {
        '/api': process.env.VITE_API_URL || 'http://localhost:5000',  // Use the API URL from .env
      },
  },
});
