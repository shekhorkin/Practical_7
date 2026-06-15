import { Link } from "react-router-dom";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

type ComponentProps = {
  card: {
    img: string;
    title: string;
  };
  index: number;
};

function MiniCard({ card, index }: ComponentProps) {
  return (
    <Box sx={{ textAlign: "center" }}>
      <Box
        component="img"
        src={card.img}
        alt={card.title}
        sx={{
          width: 70,
          height: 70,
          borderRadius: "50%",
          objectFit: "cover",
        }}
      />

      <Typography sx={{ fontWeight: "bold" }}>
        {card.title}
      </Typography>

      <Link
        to={`/building/${index}`}
        style={{ textDecoration: "none" }}
      >
        <Button variant="contained" size="small">
          Подробнее
        </Button>
      </Link>
    </Box>
  );
}

export default MiniCard;