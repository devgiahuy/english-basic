import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 5173 },
  build: {
    rollupOptions: { output: { manualChunks(id) {
      if (id.replace(/\\/g,'/').includes('/node_modules/@supabase/')) return 'supabase';
    } } },
  },
});
