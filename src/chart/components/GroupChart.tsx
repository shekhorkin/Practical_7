import Container from "@mui/material/Container";
import { BarChart } from "@mui/x-charts/BarChart";
import { LineChart } from "@mui/x-charts/LineChart";
import * as React from "react";
import { tGroup } from "../groupdata";
import SettingChart from "./SettingChart";

type GroupProps = {
  data: tGroup;
};

function GroupChart({ data }: GroupProps) {
  const [isBar, setIsBar] = React.useState(true);

  const [series, setSeries] = React.useState({
    "Максимальная цена": true,
    "Средняя цена": false,
    "Минимальная цена": false,
  });

  const enabledSeries = Object.entries(series)
    .filter((item) => item[1] === true)
    .map((item) => ({
      dataKey: item[0],
      label: item[0],
    }));

  const barSeries = enabledSeries.map((item) => ({
    ...item,
    barLabel:
      enabledSeries.length === 1
        ? ("value" as const)
        : undefined,
  }));

  const chartSetting = {
    yAxis: [{ label: "Цена гитары" }],
    height: 400,
  };

  return (
    <Container maxWidth="lg">
      {isBar ? (
        <BarChart
          dataset={data}
          xAxis={[{ scaleType: "band", dataKey: "Группа" }]}
          series={barSeries}
          slotProps={{
            legend: {
              position: {
                vertical: "bottom",
                horizontal: "center",
              },
            },
          }}
          {...chartSetting}
        />
      ) : (
        <LineChart
          dataset={data}
          xAxis={[{ scaleType: "band", dataKey: "Группа" }]}
          series={enabledSeries}
          slotProps={{
            legend: {
              position: {
                vertical: "bottom",
                horizontal: "center",
              },
            },
          }}
          {...chartSetting}
        />
      )}

      <SettingChart
        series={series}
        setSeries={setSeries}
        isBar={isBar}
        setIsBar={setIsBar}
      />
    </Container>
  );
}

export default GroupChart;