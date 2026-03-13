import MainLayout from "@/layout/MainLayout";
import { Route, Dashboard } from "@mui/icons-material";

<Route element={<MainLayout />}>
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/users" element={<Users />} />
</Route>;
