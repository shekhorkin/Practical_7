import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import structures from "../../data";
import BuildCard from "./BuildCard";

type ComponentProps = {
  count: number;
};

function Content({ count }: ComponentProps) {
  return (
    <Container maxWidth="lg">
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 3,
          my: 4,
        }}
      >
        {structures.slice(0, count).map((item, index) => (
          <BuildCard key={item.title} building={item} index={index} />
        ))}
      </Box>
    </Container>
  );
}

export default Content;
