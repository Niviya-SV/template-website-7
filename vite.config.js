import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// Set VITE_BASE to "/<repo-name>/" for GitHub Pages (the workflow does this automatically)
export default defineConfig({ plugins:[react()], base: process.env.VITE_BASE || './' })
