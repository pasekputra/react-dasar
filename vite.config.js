import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { Profiler } from 'react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // menmabhakan build

  build: {

    rollupOptions: {
      input: {
        index: "index.html",
        hello_world: "hello-world.html",
        contact: "contact.html",
        task: "task.html",
        counter: "counter.html",
        note: "note.html",
        profile: "profile.html",
        timer: "timer.html",
        guestbook: "guestbook.html",
        product: "product.html",
        online: "online.html"
      }
    }
  }
})
