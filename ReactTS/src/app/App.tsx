import MainLayout from "@/layout/MainLayout";
import HomePage from "@/layout/HomePage";
import { CssBaseline, ScopedCssBaseline } from "@mui/material";
//import { DiscountTheme } from "./providers/DiscountTheme";

const App = () => {
  return (
    <>
      <CssBaseline />
      <ScopedCssBaseline>
        <div dir="rtl">
          {/*<MainLayout />*/}
          {/*<HomePage />*/}
          <MainLayout />
        </div>
      </ScopedCssBaseline>
    </>
  );
};
export default App;
