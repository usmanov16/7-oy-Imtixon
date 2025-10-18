import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(),
  ],
})


мне нужно сделать todo-list с помошью  react redux-toolkit, в этом todo должен сделать  удаление что ты написал, добавление  todo и схранить в localstorage 