import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Container,
  Grid,
  Link,
  Paper,
  Typography,
} from "@mui/material";

const MainContent = () => {
  return (
    <Box component="main" sx={{ display: "flex" }}>
      <Container>
        <Paper
          sx={{
            p: 3,
            mb: 4,
            background: "linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)",
            color: "white",
          }}
        >
          <CardMedia
            component="img"
            height="100"
            src={`https://picsum.photos/300/200?1}`}
          />
          <Typography variant="h3" component="h1" gutterBottom align="center">
            Welcome!
          </Typography>
          <Typography variant="h6" gutterBottom>
            This is a demo page
          </Typography>
          <Button variant="contained" color="secondary">
            Start
          </Button>
        </Paper>

        {/* Cards Section */}
        <Grid container spacing={3}>
          {[1, 2, 3, 4, 5, 6].map((index) => (
            <Grid size={{ xs: 12, sm: 12, md: 4 }} key={index}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={`https://picsum.photos/300/200?${index}`}
                  alt={`Random image ${index}`}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h5" component="h2">
                    Card {index}
                  </Typography>
                  <Typography>
                    <Link href="#" color="inherit" underline="hover">
                      Text with link
                    </Link>
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button variant="contained" color="secondary" size="small">
                    Share {index}
                  </Button>
                  <Button variant="outlined" color="primary" size="small">
                    Learn More {index}
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Additional Content Section */}
        <Paper sx={{ p: 3, mt: 4 }}>
          <Card sx={{ transition: "0.3s", "&:hover": { boxShadow: 8 } }}>
            Hover over me
          </Card>
          <Typography variant="h4" gutterBottom>
            Main Content
          </Typography>
          <Typography>Main text</Typography>
        </Paper>
      </Container>
    </Box>
  );
};
export default MainContent;
