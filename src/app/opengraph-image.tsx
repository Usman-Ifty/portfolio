import { ImageResponse } from "next/og";
import { person } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${person.name}, ${person.role}`;

const square = (color: string) => <div style={{ display: "flex", width: 34, height: 34, borderRadius: 8, background: color }} />;

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 80, background: "linear-gradient(135deg, #191537 0%, #07090f 55%, #06222b 100%)", color: "#f1f4f9" }}>
      <div style={{ display: "flex", gap: 10 }}>
        {square("#3fdcf5")}
        {square("#a99bff")}
        {square("#ffb46b")}
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 38, color: "#a5afc0" }}>{person.name}</div>
        <div style={{ display: "flex", fontSize: 76, marginTop: 14, color: "#a99bff" }}>AI/ML Engineer &</div>
        <div style={{ display: "flex", fontSize: 76, color: "#3fdcf5" }}>Full-Stack Developer</div>
      </div>
      <div style={{ display: "flex", fontSize: 28, color: "#a5afc0" }}>{`${person.current} · also builds iOS apps`}</div>
    </div>,
    size,
  );
}
