import guitars from "../table";
import { DataGrid, GridRowsProp, GridColDef } from "@mui/x-data-grid";
import { ruRU } from "@mui/x-data-grid/locales";
import Container from "@mui/material/Container";

function BrandsGrid() {
  const rows: GridRowsProp = guitars;
  const columns: GridColDef[] = [
    { field: "Бренд", headerName: "Бренд", flex: 1 },
    { field: "Ценовая категория", headerName: "Ценовая категория", flex: 1 },
    { field: "Музыкальный жанр", headerName: "Музыкальный жанр", flex: 1 },
    { field: "Штаб-квартира", headerName: "Штаб-квартира", flex: 1 },
    { field: "Год основания", headerName: "Год основания", flex: 1 },
    { field: "Средняя цена гитары", headerName: "Средняя цена гитары", flex: 1 },
  ];

  return (
    <Container maxWidth="lg" sx={{ height: "700px", mt: "20px" }}>
      <DataGrid
        localeText={ruRU.components.MuiDataGrid.defaultProps.localeText}
        rows={rows}
        columns={columns}
        showToolbar={true}
      />
    </Container>
  );
}

export default BrandsGrid;
