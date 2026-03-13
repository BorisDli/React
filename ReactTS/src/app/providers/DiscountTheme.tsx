import { createTheme } from "@mui/material/styles";
import type { ThemeOptions } from "@mui/material/styles";

export const discountTokens: ThemeOptions = {
  palette: {
    primary: {
      main: "rgb(255, 255, 0)",
    },
    secondary: {
      main: "rgb(229, 229, 234)",
    },
  },
  direction: "rtl",
  shape: {
    borderRadius: 4,
  },
  typography: {
    fontFamily:
      'var(--font-primary, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif)',
  },
};

export const discountComponents: ThemeOptions["components"] = {
  MuiButton: {
    defaultProps: {
      disableElevation: true,
    },
    styleOverrides: {
      root: {
        minWidth: "unset",
        textTransform: "capitalize",
        "&:hover": {
          textDecoration: "underline",
        },
      },
    },
  },
};

const DiscountTheme = createTheme({
  ...discountTokens,
  components: discountComponents,
});

export default DiscountTheme;
