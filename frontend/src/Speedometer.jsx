import React from "react";
import { RadialBarChart, RadialBar } from "recharts";

const Speedometer = ({ speed }) => {
  const data = [{ name: "speed", value: speed }];

  return (
    <RadialBarChart
      width={300}
      height={300}
      innerRadius="70%"
      outerRadius="100%"
      data={data}
      startAngle={180}
      endAngle={0}
    >
      <RadialBar minAngle={15} dataKey="value" />
    </RadialBarChart>
  );
};

export default Speedometer;