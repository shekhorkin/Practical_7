import Box from "@mui/material/Box";
import data from "../../data";
import MiniCard from "./MiniCard";

type ComponentProps = {
  count: number;
};

function MiniCardsLine({ count }: ComponentProps) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "repeat(2, 1fr)",
          md: `repeat(${count}, 1fr)`,
        },
        gap: 3,
        alignItems: "start",
        my: 3,
      }}
    >
      {data.slice(0, count).map((card, index) => 
      (<MiniCard key={card.title} card={card} index={index} />
      ))}
    </Box>
  );
}

export default MiniCardsLine;
