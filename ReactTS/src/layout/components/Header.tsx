import { Search as SearchIcon, Menu as MenuIcon } from "@mui/icons-material";
import {
  AppBar,
  Button,
  Toolbar,
  Typography,
  Avatar,
  IconButton,
} from "@mui/material";
export default function Header() {
  return (
    <AppBar
      sx={{
        position: "fixed",
        width: "100%",
        borderBottom: "3px solid #828282",
        boxShadow: 6,
        background: "linear-gradient(to bottom, #19d219, #ddffdd)",
        py: 1, // padding сверху и снизу
      }}
    >
      <Toolbar>
        <Avatar alt="vite" src="/public/vite.svg" />
        <Typography variant="h6" component="div" sx={{ mx: 4, flexGrow: 1 }}>
          Panel
        </Typography>
        <IconButton size="large" aria-label="search" color="inherit">
          <SearchIcon />
        </IconButton>
        <Button variant="outlined" color="secondary">
          Log in
        </Button>
        <IconButton size="large" edge="start" aria-label="menu" sx={{ mr: 2 }}>
          <MenuIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
