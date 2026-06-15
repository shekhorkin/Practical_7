import { Link } from "react-router-dom";
import structures from "../../data";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import ImageListItemBar from "@mui/material/ImageListItemBar";

const imgData = structures.slice(0, 4);

function Gallery() {
  return (
    <Container maxWidth="xl">
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(3, 1fr)",
          },
          gridTemplateRows: {
            xs: "repeat(4, 200px)",
            md: "repeat(2, 200px)",
          },
          gap: 2,
          m: "20px auto",
        }}
      >
        {imgData.map((item, index) => (
          <Box
            key={item.title}
            component={Link}
            to={`/building/${index}`}
            sx={{
              position: "relative",
              overflow: "hidden",
              display: "block",
              color: "inherit",
              textDecoration: "none",
              gridColumn: {
                xs: "span 1",
                md: index === 0 || index === 3 ? "span 2" : "span 1",
              },
              gridRow: "span 1",
            }}
          >
            <Box
              component="img"
              src={item.img}
              alt={item.title}
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
            <ImageListItemBar position="bottom" title={item.title} />
          </Box>
        ))}
      </Box>
    </Container>
  );
}

export default Gallery;
