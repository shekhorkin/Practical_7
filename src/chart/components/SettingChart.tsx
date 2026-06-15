import * as React from "react";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import RadioGroup from "@mui/material/RadioGroup";
import Radio from "@mui/material/Radio";

export type tSeries = {
  "Максимальная цена": boolean;
  "Средняя цена": boolean;
  "Минимальная цена": boolean;
};

type CheckboxProps = {
  series: tSeries;
  setSeries: React.Dispatch<React.SetStateAction<tSeries>>;
  isBar: boolean;
  setIsBar: React.Dispatch<React.SetStateAction<boolean>>;
};

function SettingChart({
  series,
  setSeries,
  isBar,
  setIsBar,
}: CheckboxProps) {
  const handleCheckboxChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const seriesName = event.target.name as keyof tSeries;

    setSeries((previousSeries) => ({
      ...previousSeries,
      [seriesName]: event.target.checked,
    }));
  };

  const handleChartTypeChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setIsBar(event.target.value === "bar");
  };

  return (
    <Stack
      component="div"
      direction="row"
      divider={<Divider orientation="vertical" flexItem />}
      spacing={2}
      sx={{
        my: 2.5,
        justifyContent: "center",
      }}
    >
      <FormControl>
        <FormLabel id="label-radio-group">
          Тип диаграммы:
        </FormLabel>

        <RadioGroup
          aria-labelledby="label-radio-group"
          name="chart-type"
          value={isBar ? "bar" : "line"}
          onChange={handleChartTypeChange}
        >
          <FormControlLabel
            value="bar"
            control={<Radio />}
            label="Гистограмма"
          />

          <FormControlLabel
            value="line"
            control={<Radio />}
            label="Линейная"
          />
        </RadioGroup>
      </FormControl>

      <FormControl>
        <FormLabel id="label-checkbox-group">
          На диаграмме показать:
        </FormLabel>

        <FormControlLabel
          control={
            <Checkbox
              checked={series["Максимальная цена"]}
              onChange={handleCheckboxChange}
              name="Максимальная цена"
            />
          }
          label="максимальную цену"
        />

        <FormControlLabel
          control={
            <Checkbox
              checked={series["Средняя цена"]}
              onChange={handleCheckboxChange}
              name="Средняя цена"
            />
          }
          label="среднюю цену"
        />

        <FormControlLabel
          control={
            <Checkbox
              checked={series["Минимальная цена"]}
              onChange={handleCheckboxChange}
              name="Минимальная цена"
            />
          }
          label="минимальную цену"
        />
      </FormControl>
    </Stack>
  );
}

export default SettingChart;