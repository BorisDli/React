import {
  Avatar,
  Box,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import {
  Settings as SettingsIcon,
  Help as HelpIcon,
  Home as HomeIcon,
  Info as InfoIcon,
  ContactMail as ContactIcon,
  Work as WorkIcon,
  Dns,
  People,
  PermMedia,
  Public,
} from "@mui/icons-material";

const dataIconNext = [
  { icon: <People />, label: "Authentication" },
  { icon: <Dns />, label: "Database" },
  { icon: <PermMedia />, label: "Storage" },
  { icon: <Public />, label: "Hosting" },
];
const itemsData = dataIconNext.map((item) => (
  <ListItemButton
    key={item.label}
    sx={{ py: 0, minHeight: 32, color: "rgba(255,255,255,.8)" }}
  >
    <ListItemIcon sx={{ color: "inherit" }}>{item.icon}</ListItemIcon>
    <ListItemText
      primary={item.label}
      slotProps={{
        primary: {
          color: "primary",
          fontSize: 15,
          fontWeight: "medium",
          lineHeight: "20px",
          mb: "4px",
        },
      }}
    />
  </ListItemButton>
));

const listItems = (
  <List>
    {["Home", "About", "Contacts"].map((text, index) => (
      <ListItem key={text} disablePadding>
        <ListItemButton>
          <ListItemIcon>
            {index === 0 ? (
              <HomeIcon />
            ) : index === 1 ? (
              <InfoIcon />
            ) : (
              <ContactIcon />
            )}
          </ListItemIcon>
          <ListItemText primary={text} />
        </ListItemButton>
      </ListItem>
    ))}
  </List>
);

const Sidebar = ({ drawerWidth }: { drawerWidth: number }) => {
  return (
    <Box
      sx={{
        width: drawerWidth,
        height: "100%",
        border: "1px solid #ddd",
        boxShadow: 6,
        p: 2,
        mt: 8,
        ml: 2,
        bgcolor: "#5b5b5b",
      }}
    >
      <List>
        <ListItem>
          <ListItemAvatar>
            <Avatar>
              <WorkIcon />
            </Avatar>
          </ListItemAvatar>
          <ListItemAvatar>
            <Avatar alt="vite" src="/public/vite.svg" />
          </ListItemAvatar>
          <ListItemText primary="Work" secondary="2026" />
        </ListItem>
        <ListItemButton>
          <ListItemIcon>
            <SettingsIcon color="warning" />
          </ListItemIcon>
          <ListItemText primary="Settings" />
        </ListItemButton>
        <ListItemButton>
          <ListItemIcon>
            <HelpIcon />
          </ListItemIcon>
          <ListItemText primary="Help" />
        </ListItemButton>
      </List>
      <Divider />
      {listItems}
      <Divider />
      {itemsData}
    </Box>
  );
};
export default Sidebar;
