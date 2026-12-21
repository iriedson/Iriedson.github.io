import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    // three.js passa do limite padrão de aviso, em arquivo separado
    build: { chunkSizeWarningLimit: 600 },
});
