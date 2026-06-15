import * as React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import GroupGrid from "./components/GroupGrid";
import GroupChart from "./components/GroupChart";
import { headquarters, years, priceCategories, tGroup } from "./groupdata";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";

const groups = {
  "Штаб-квартира": headquarters,
  "Год основания": years,
  "Ценовая категория": priceCategories,
};

type tSelect = keyof typeof groups;

function Chart() {
  const [group, setGroup] = React.useState<tSelect>("Штаб-квартира");
  const [groupData, setGroupData] = React.useState<tGroup>(headquarters);

  const handleChange = (event: SelectChangeEvent) => {
    const selectedGroup = event.target.value as tSelect;
    setGroup(selectedGroup);
    setGroupData(groups[selectedGroup]);
  };

  return (
    <div>
      <Navbar active="3" />

      <Box sx={{ width: "220px", m: "20px auto" }}>
        <FormControl fullWidth>
          <InputLabel>Группировать по</InputLabel>
          <Select
            id="select-group"
            value={group}
            label="Группировать по"
            onChange={handleChange}
          >
            <MenuItem value="Штаб-квартира">Штаб-квартире</MenuItem>
            <MenuItem value="Год основания">Году основания</MenuItem>
            <MenuItem value="Ценовая категория">Ценовой категории</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <GroupChart data={groupData} />
      <GroupGrid data={groupData} />
      <Footer />
    </div>
  );
}

export default Chart;
