import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './neu.css'
import App from './App.tsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)


// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import "./index.css";
// import App from "./App";

// const rootElement = document.getElementById("root");

// if (!rootElement) {
//   throw new Error("Root element not found");
// }

// createRoot(rootElement).render(
//   <StrictMode>
//     <App />
//   </StrictMode>
// );