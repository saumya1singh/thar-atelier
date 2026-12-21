import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Served from https://<user>.github.io/thar-atelier/
export default defineConfig({ base: '/thar-atelier/', plugins: [react()], build: { target: 'es2019' } });
