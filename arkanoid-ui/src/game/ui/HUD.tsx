import React, {type CSSProperties } from "react";

export type HUDProps = {
  score: number;
  lives: number;
  level: number;
  style?: CSSProperties;
  className?: string;
};

function dotRow(count: number) {
  // Render lives as small filled circles
  const items = [];
  for (let i = 0; i < count; i++) {
    items.push(
      React.createElement("span", {
        key: i,
        style: {
          display: "inline-block",
          width: 8,
          height: 8,
          borderRadius: "50%",
          marginRight: 6,
          background: "#30d158", // green-ish
          verticalAlign: "middle",
        },
      })
    );
  }
  return items;
}

export default function HUD(props: HUDProps) {
  const rootStyle: CSSProperties = {
    display: "grid",
    gridAutoFlow: "column",
    justifyContent: "space-between",
    alignItems: "center",
    width: 800,
    maxWidth: "100%",
    padding: "8px 12px",
    borderRadius: 12,
    background: "rgba(255,255,255,0.06)",
    backdropFilter: "blur(2px)",
    boxShadow: "0 2px 10px rgba(0,0,0,0.25)",
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
    fontSize: 14,
    color: "#eaeaea",
    ...props.style,
  };

  const blockStyle: CSSProperties = { display: "flex", alignItems: "center", gap: 8 };

  return React.createElement(
    "div",
    { className: props.className, style: rootStyle, "aria-label": "HUD" },
    // Left: Level
    React.createElement(
      "div",
      { style: blockStyle },
      React.createElement("span", { style: { opacity: 0.75 } }, "Level"),
      React.createElement("strong", null, String(props.level + 1))
    ),
    // Center: Score
    React.createElement(
      "div",
      { style: blockStyle },
      React.createElement("span", { style: { opacity: 0.75 } }, "Score"),
      React.createElement("strong", null, props.score.toLocaleString())
    ),
    // Right: Lives
    React.createElement(
      "div",
      { style: blockStyle, "aria-label": `Lives: ${props.lives}` },
      React.createElement("span", { style: { opacity: 0.75, marginRight: 6 } }, "Lives"),
      React.createElement("div", null, ...dotRow(Math.max(0, props.lives)))
    )
  );
}
