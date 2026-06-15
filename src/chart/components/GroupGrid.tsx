import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { ruRU } from "@mui/x-data-grid/locales";
import Container from "@mui/material/Container";
import { tGroup } from "../groupdata";

type GroupProps = {
  data: tGroup;
};

function GroupGrid({ data }: GroupProps) {
  const columns: GridColDef[] = [
    { field: "Группа", headerName: "Группа", flex: 1 },
    { field: "Минимальная цена", headerName: "Минимальная цена", flex: 1 },
    { field: "Максимальная цена", headerName: "Максимальная цена", flex: 1 },
    { field: "Средняя цена", headerName: "Средняя цена", flex: 1 },
  ];

  return (
    <Container maxWidth="lg" sx={{ height: "700px", mt: "20px" }}>
      <DataGrid
        rows={data}
        columns={columns}
        localeText={ruRU.components.MuiDataGrid.defaultProps.localeText}
        showToolbar={true}
      />
    </Container>
  );
}

export default GroupGrid;
