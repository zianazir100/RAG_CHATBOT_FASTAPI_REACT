
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {

        proxy: {
  "/hello":  { target: "https://chatbot-backend-v2gp.onrender.com", changeOrigin: true },
  "/upload": { target: "https://chatbot-backend-v2gp.onrender.com", changeOrigin: true },
  "/chat":   { target: "https://chatbot-backend-v2gp.onrender.com", changeOrigin: true }
},
    // proxy: {
    //   // requests to these paths get forwarded to FastAPI
    //   "/hello": "http://localhost:8000",
    //   "/upload": "http://localhost:8000",
    //   "/chat": "http://localhost:8000",
    // },

  },
});


