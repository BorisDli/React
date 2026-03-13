import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
//import "./index.css";
import App from "./app/App.tsx";
import { ThemeProvider } from "@/app/providers/ThemeProvider";
//import { ThemeDiscount } from "@/app/providers/ThemeDiscount";

/*
import { createTheme, ThemeProvider } from "@mui/material/styles";
const theme = createTheme({
  typography: {
    fontFamily: `system-ui, "Segoe UI", Roboto, Helvetica, "Segoe UI Emoji"`,
  },
});
*/
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/*<ThemeProvider theme={theme}>*/}
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
);
