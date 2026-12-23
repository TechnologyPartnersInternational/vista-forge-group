import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";

export const mount = (root: HTMLElement) =>
  createRoot(root).render(
    <HelmetProvider>
      <App />
    </HelmetProvider>,
  );
