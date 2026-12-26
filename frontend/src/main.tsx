import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import "./charts/chartOptions.ts";

import "@mantine/core/styles.css";
import { MantineProvider } from "@mantine/core";
import { theme } from "./config/theme";


createRoot(document.getElementById('root')!).render(
  <StrictMode>

    <MantineProvider theme={theme} defaultColorScheme='dark'>
      <App />
    </MantineProvider>

  </StrictMode>,
)
