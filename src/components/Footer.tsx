import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

function Footer() {
  return (
    <Box
      sx={{
        mt: 4,
        py: 3,
        textAlign: "right",
        bgcolor: "#f5f5f5",
      }}
    >
      <Typography variant="body2" sx={{ mr: 3 }} color="text.secondary">
        Шехоркин ВИ
      </Typography>
    </Box>
  );
}

export default Footer;
