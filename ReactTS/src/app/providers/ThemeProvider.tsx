import type { ReactNode } from "react";
import { ThemeProvider as MuiThemeProvider, createTheme } from "@mui/material";
import CssBaseline from "@mui/material/CssBaseline";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "rgb(0, 255, 0)",
    },
  },
  direction: "rtl",
  typography: {
    fontFamily: `system-ui, Roboto`,
  },
});
interface Props {
  children: ReactNode;
}
export const ThemeProvider = ({ children }: Props) => {
  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
};
