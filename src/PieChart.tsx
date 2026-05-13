import { useMemo, useState } from "react";
import * as d3 from "d3";

type PieData = {
  name: string;
  value: number;
};

type PieChartProps = {
  data: PieData[];
  width?: number;
  height?: number;
};

const COLORS = [
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
  "#EC4899",
  "#14B8A6",
];

export function PieChart({
  data,
  width = 400,
  height = 400,
}: PieChartProps) {
  const [tooltip, setTooltip] = useState<{
    x: number;
    y: number;
    label: string;
    value: number;
  } | null>(null);

  // Soma total
  const total = useMemo(() => {
    return data.reduce((acc, item) => acc + item.value, 0);
  }, [data]);

  // Responsivo
  const radius = Math.min(width, height) / 2;

  // Pizza
  const pieGenerator = d3
    .pie<PieData>()
    .value((d) => d.value)
    .sort(null);

  const pieData = pieGenerator(data);

  // Arcos
  const arcGenerator = d3
    .arc<d3.PieArcDatum<PieData>>()
    .innerRadius(0)
    .outerRadius(radius - 10);

  return (
    <div className="container-fluid">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8">
          <div
            className="position-relative w-100"
            style={{
              maxWidth: width,
              margin: "0 auto",
            }}
          >
            {/* SVG Responsivo */}
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-100 h-auto"
            >
              <g transform={`translate(${width / 2}, ${height / 2})`}>
                {pieData.map((arc, index) => {
                  const path = arcGenerator(arc);

                  return (
                    <path
                      key={arc.data.name}
                      d={path || ""}
                      fill={COLORS[index % COLORS.length]}
                      stroke="#fff"
                      strokeWidth={2}
                      onMouseMove={(event) => {
                        setTooltip({
                          x: event.clientX,
                          y: event.clientY,
                          label: arc.data.name,
                          value: arc.data.value,
                        });
                      }}
                      onMouseLeave={() => setTooltip(null)}
                      style={{
                        cursor: "pointer",
                        transition: "0.2s",
                      }}
                    />
                  );
                })}
              </g>
            </svg>

            {/* Tooltip */}
            {tooltip && (
              <div
                className="position-fixed bg-dark text-white p-2 rounded shadow"
                style={{
                  top: tooltip.y + 10,
                  left: tooltip.x + 10,
                  fontSize: 14,
                  pointerEvents: "none",
                  zIndex: 999,
                }}
              >
                <strong>{tooltip.label}</strong>
                <br />
                Quantidade: {tooltip.value}
                <br />
                Percentual:{" "}
                {((tooltip.value / total) * 100).toFixed(1)}%
              </div>
            )}

            {/* Legendas */}
            <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
              {data.map((item, index) => (
                <div
                  key={item.name}
                  className="d-flex align-items-center gap-2"
                >
                  <div
                    style={{
                      width: 14,
                      height: 14,
                      background:
                        COLORS[index % COLORS.length],
                      borderRadius: 4,
                    }}
                  />

                  <span className="small">
                    {item.name} ({item.value})
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}