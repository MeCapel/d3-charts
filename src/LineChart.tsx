import { useMemo, useState } from "react";
import * as d3 from "d3";

interface LineData {
  date: Date;
  value: number;
}

interface LineChartProps {
  data: LineData[];
  width?: number;
  height?: number;
}

export function LineChart({
  data,
  width = 800,
  height = 400,
}: LineChartProps) {
  const [tooltip, setTooltip] = useState<{
    x: number;
    y: number;
    date: string;
    value: number;
    percentage: number;
  } | null>(null);

  // Margens internas
  const margin = {
    top: 20,
    right: 30,
    bottom: 50,
    left: 50,
  };

  // Área útil
  const innerWidth =
    width - margin.left - margin.right;

  const innerHeight =
    height - margin.top - margin.bottom;

  // Escala X
  const xScale = useMemo(() => {
    return d3
      .scaleTime()
      .domain(
        d3.extent(data, (d) => d.date) as [
          Date,
          Date
        ]
      )
      .range([0, innerWidth]);
  }, [data, innerWidth]);

  // Escala Y
  const yScale = useMemo(() => {
    return d3
      .scaleLinear()
      .domain([
        0,
        d3.max(data, (d) => d.value) || 0,
      ])
      .nice()
      .range([innerHeight, 0]);
  }, [data, innerHeight]);

  // Linha
  const lineGenerator = d3
    .line<LineData>()
    .x((d) => xScale(d.date))
    .y((d) => yScale(d.value))
    .curve(d3.curveMonotoneX);

  const linePath = lineGenerator(data);

  // Crescimento total
  const growthPercentage = useMemo(() => {
    if (data.length < 2) return 0;

    const first = data[0].value;
    const last = data[data.length - 1].value;

    return ((last - first) / first) * 100;
  }, [data]);

  return (
    <div className="container-fluid">
      <div className="row justify-content-center">
        <div className="col-12">

          {/* Scroll horizontal em telas pequenas */}
          <div
            className="overflow-auto"
            style={{
              width: "100%",
            }}
          >
            <div
              className="position-relative"
              style={{
                minWidth: width,
                maxWidth: width,
                margin: "0 auto",
              }}
            >
              {/* SVG responsivo */}
              <svg
                viewBox={`0 0 ${width} ${height}`}
                className="w-100 h-auto"
              >
                <g
                  transform={`translate(${margin.left}, ${margin.top})`}
                >

                  {/* Grid horizontal */}
                  {yScale.ticks(5).map(
                    (tickValue, index) => (
                      <g
                        key={index}
                        transform={`translate(0, ${yScale(
                          tickValue
                        )})`}
                      >
                        <line
                          x1={0}
                          x2={innerWidth}
                          stroke="#E5E7EB"
                        />

                        <text
                          x={-10}
                          dy="0.32em"
                          textAnchor="end"
                          fontSize={12}
                          fill="#6B7280"
                        >
                          {tickValue}
                        </text>
                      </g>
                    )
                  )}

                  {/* Linha principal */}
                  <path
                    d={linePath || ""}
                    fill="none"
                    stroke="#3B82F6"
                    strokeWidth={3}
                  />

                  {/* Pontos */}
                  {data.map((point, index) => {
                    const x = xScale(point.date);
                    const y = yScale(point.value);

                    let percentage = 0;

                    if (index > 0) {
                      const previous =
                        data[index - 1].value;

                      percentage =
                        ((point.value -
                          previous) /
                          previous) *
                        100;
                    }

                    return (
                      <circle
                        key={index}
                        cx={x}
                        cy={y}
                        r={6}
                        fill="#2563EB"
                        onMouseMove={(event) => {
                          setTooltip({
                            x: event.clientX,
                            y: event.clientY,
                            date:
                              point.date.toLocaleDateString(),
                            value: point.value,
                            percentage,
                          });
                        }}
                        onMouseLeave={() =>
                          setTooltip(null)
                        }
                        style={{
                          cursor: "pointer",
                        }}
                      />
                    );
                  })}

                  {/* Eixo X */}
                  {xScale.ticks(5).map(
                    (tickDate, index) => (
                      <g
                        key={index}
                        transform={`translate(${xScale(
                          tickDate
                        )}, ${innerHeight})`}
                      >
                        <line
                          y2="6"
                          stroke="#6B7280"
                        />

                        <text
                          y="20"
                          textAnchor="middle"
                          fontSize={12}
                          fill="#6B7280"
                        >
                          {d3.timeFormat("%d/%m")(
                            tickDate
                          )}
                        </text>
                      </g>
                    )
                  )}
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
                  <div>
                    <strong>
                      {tooltip.date}
                    </strong>
                  </div>

                  <div>
                    Users: {tooltip.value}
                  </div>

                  <div>
                    Variação:{" "}
                    {tooltip.percentage.toFixed(
                      1
                    )}
                    %
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Crescimento total */}
          <div
            className="text-center mt-4 fw-bold"
            style={{
              fontSize: 18,
            }}
          >
            Crescimento total:{" "}
            <span
              style={{
                color:
                  growthPercentage >= 0
                    ? "green"
                    : "red",
              }}
            >
              {growthPercentage.toFixed(1)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}