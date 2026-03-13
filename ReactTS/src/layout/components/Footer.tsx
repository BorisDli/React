import { Box, Container, Divider, Grid, Link, Typography } from "@mui/material";
const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        width: "100%",
        borderTop: "3px solid #828282",
        bgcolor: "rgba(0, 0, 0, 0.9)",
        color: "rgb(0, 255, 98)",
        py: 3, // padding сверху и снизу
        zIndex: (theme) => theme.zIndex.drawer + 1, // поверх других
      }}
    >
      <Container>
        <Grid container spacing={3} textAlign="left">
          <Grid size={4}>
            <Typography variant="h6" gutterBottom align="center">
              <Link href="#" color="inherit" underline="hover">
                About
              </Link>
            </Typography>
            <Typography variant="body2" color="white">
              © {new Date().getFullYear()} Copyright
            </Typography>
            <Divider orientation="vertical" flexItem color="white" />
          </Grid>
          <Grid size={4}>
            <Typography variant="h6" gutterBottom align="center">
              Contacts
            </Typography>
            <Typography variant="body2" color="white">
              Email: info@example.com
              <br />
              Telephone: (+974) 123-45-67
            </Typography>
            <Divider orientation="vertical" flexItem color="white" />
          </Grid>
          <Grid size={4}>
            <Typography variant="h6" gutterBottom>
              Social
            </Typography>
            <Typography variant="body2" color="white">
              Facebook | Instagram
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
export default Footer;
