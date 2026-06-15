import { Link } from "react-router-dom";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";

const StyledTypography = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
  textAlign: "justify",
  marginBottom: theme.spacing(1),
}));

type ComponentProps = {
  building: {
    img: string;
    title: string;
    description: string[];
  };
  index: number;
};

function BuildCard({ building, index }: ComponentProps) {
  const imageFirst = index % 2 === 1;

  const textBlock = (
    <Box
      sx={{
        width: { xs: "100%", md: "55%" },
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: "center",
        gap: 3,
      }}
    >
      <Box sx={{ width: { xs: "100%", md: "35%" } }}>
        <Typography variant="h6" sx={{ fontWeight: "bold", textAlign: "center" }}>
          {building.title}
        </Typography>
      </Box>

      <Box sx={{ width: { xs: "100%", md: "65%" } }}>
        {building.description.map((item, ind) => (
          <StyledTypography key={ind} variant="body2">
            {item}
          </StyledTypography>
        ))}

        <CardActions sx={{ p: 0 }}>
          <Button component={Link} to={`/building/${index}`} size="small">
            Подробнее
          </Button>
        </CardActions>
      </Box>
    </Box>
  );

  const imageBlock = (
    <Box
      component="img"
      src={building.img}
      alt={building.title}
      sx={{
        width: { xs: "100%", md: "45%" },
        height: { xs: 180, md: 150 },
        objectFit: "cover",
        borderRadius: 4,
      }}
    />
  );

  return (
    <Card
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        gap: 3,
        alignItems: "center",
        bgcolor: "#bcdfff",
        borderRadius: 4,
        p: 2,
        boxShadow: 0,
      }}
    >
      {imageFirst ? imageBlock : textBlock}
      {imageFirst ? textBlock : imageBlock}
    </Card>
  );
}

export default BuildCard;
