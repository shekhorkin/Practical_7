import Navbar from "../components/Navbar";
import structures from "../data";
import { Link, useParams } from "react-router-dom";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Grid from "@mui/material/Grid";

function Building() {
  const { id } = useParams();
  const index = Number(id);
  const building = structures[index] ?? structures[0];

  return (
    <div>
      <Navbar active="1" />

      <Container maxWidth="lg" sx={{ mt: 2 }}>
        <Breadcrumbs sx={{ mb: 2 }}>
          <Link to="/" style={{ textDecoration: "none", color: "#1976d2" }}>
            Главная
          </Link>
          <Typography>{building.title}</Typography>
        </Breadcrumbs>

        <Typography variant="h5" align="center" sx={{ mb: 2 }}>
          {building.title}
        </Typography>

        <Box
          component="img"
          src={building.img}
          alt={building.title}
          sx={{
            display: "block",
            maxWidth: "420px",
            width: "100%",
            mx: "auto",
            mb: 3,
          }}
        />

        <Grid container spacing={3}>
          {building.description.map((text, index) => (
            <Grid size={{ xs: 12, md: 6 }} key={index}>
                <Typography sx={{ textAlign: "justify" }}>
                    {text}
                </Typography>
            </Grid>
          ))}
        </Grid>
      </Container>
    </div>
  );
}

export default Building;