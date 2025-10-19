import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import jsconfigPaths from 'vite-jsconfig-paths';
import path from 'path';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const API_URL = env.VITE_APP_BASE_NAME || '/';
  const PORT = 3000;

  return {
    base: API_URL,

    plugins: [react(), jsconfigPaths()],

    server: {
      open: true,
      port: PORT,
      host: true,
      hmr: {
        overlay: false // prevent full-page reloads on small errors
      }
    },

    preview: {
      open: true,
      host: true
    },

    resolve: {
      alias: {
        '@ant-design/icons': path.resolve(__dirname, 'node_modules/@ant-design/icons')
        // keep or add more aliases here safely
      }
    },

    define: {
      global: 'window' // legacy support if any package requires it
    },

    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-router-dom',
        '@mui/material',
        '@mui/system',
        '@emotion/react',
        '@emotion/styled',
        'axios',
        'formik',
        'yup',
        'dayjs',
        'framer-motion',
        'notistack',
        'react-otp-input'
      ],
      force: true // pre-optimizes once for faster load later
    },

    build: {
      sourcemap: false,
      chunkSizeWarningLimit: 9999,
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom', 'react-router-dom', '@mui/material', '@emotion/react', '@emotion/styled']
          }
        }
      }
    }
  };
});
