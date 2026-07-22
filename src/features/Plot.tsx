import { extent, line, scaleLinear } from "d3";
import type { Point } from "../core/schema";

export function Plot({ points, label }: { points: Point[]; label: string }) {
  const width = 620;
  const height = 220;
  const margin = 26;
  const xExtent = extent(points, (point) => point.x) as [number, number];
  const yExtent = extent(points, (point) => point.y) as [number, number];
  const x = scaleLinear()
    .domain(
      xExtent[0] === xExtent[1] ? [xExtent[0] - 1, xExtent[1] + 1] : xExtent,
    )
    .range([margin, width - margin]);
  const padding = Math.max(0.1, (yExtent[1] - yExtent[0]) * 0.12);
  const y = scaleLinear()
    .domain([yExtent[0] - padding, yExtent[1] + padding])
    .range([height - margin, margin]);
  const path =
    line<Point>()
      .x((point) => x(point.x))
      .y((point) => y(point.y))(points) ?? "";
  return (
    <svg
      className="plot"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={label}
    >
      <line
        x1={margin}
        x2={width - margin}
        y1={height - margin}
        y2={height - margin}
        className="axis"
      />
      <line
        x1={margin}
        x2={margin}
        y1={margin}
        y2={height - margin}
        className="axis"
      />
      <path d={path} className="curve" />
      {points.map((point, index) => (
        <circle
          key={`${point.x}-${index}`}
          cx={x(point.x)}
          cy={y(point.y)}
          r="3"
          className="dot"
        />
      ))}
    </svg>
  );
}
