import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/MedPhys-Sim/', // ⚠️ لو اسم المستودع مختلف، غيّره هنا
  server: { port: 5173 },
});
