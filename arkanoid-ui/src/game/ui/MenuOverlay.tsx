import React, {type CSSProperties } from "react";

export type MenuOverlayProps = {
  paused: boolean;
  over: boolean;
  levelCleared: boolean;
  score: number;
  level: number;
  lives: number;

  onResume: () => void;     // resume when paused
  onRestart: () => void;    // restart whole game
  onNextLevel: () => void;  // continue after level clear

  visible?: boolean;        // force visibility (optional). If omitted, it's derived from paused/over/levelCleared
  className?: string;
  style?: CSSProperties;
};

export default function MenuOverlay(props: MenuOverlayProps) {
  const shouldShow =
    props.visible ||
    props.paused ||
    props.over ||
    props.levelCleared;

    console.log("props", props)

  if (!shouldShow) {
    return React.createElement(React.Fragment, null);
  }

  const rootStyle: CSSProperties = {
    position: "fixed",
    inset: 0,
    display: "grid",
    placeItems: "center",
    background: "rgba(0,0,0,0.6)",
    zIndex: 1000,
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
    ...props.style,
  };

  const cardStyle: CSSProperties = {
    width: "min(92vw, 520px)",
    borderRadius: 16,
    padding: "20px 20px 16px",
    background: "linear-gradient(180deg, rgba(24,24,28,0.95), rgba(18,18,20,0.95))",
    color: "#f2f2f2",
    boxShadow: "0 8px 30px rgba(0,0,0,0.35)",
    border: "1px solid rgba(255,255,255,0.08)",
  };

  const titleStyle: CSSProperties = {
    margin: 0,
    marginBottom: 6,
    fontSize: 24,
    fontWeight: 700,
    letterSpacing: 0.2,
  };

  const subtitleStyle: CSSProperties = {
    margin: 0,
    marginBottom: 16,
    opacity: 0.8,
  };

  const statsStyle: CSSProperties = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "rgba(255,255,255,0.06)",
    borderRadius: 10,
    padding: "10px 12px",
    marginBottom: 16,
  };

  const btnRowStyle: CSSProperties = {
    display: "flex",
    gap: 10,
    justifyContent: "flex-end",
    flexWrap: "wrap",
  };

  const primaryBtn: CSSProperties = {
    appearance: "none",
    border: "none",
    borderRadius: 10,
    padding: "10px 14px",
    fontWeight: 700,
    cursor: "pointer",
    background: "#30d158",
    color: "#0d0d0f",
    boxShadow: "0 2px 10px rgba(0,0,0,0.25)",
  };

  const secondaryBtn: CSSProperties = {
    ...primaryBtn,
    background: "transparent",
    color: "#eaeaea",
    border: "1px solid rgba(255,255,255,0.18)",
  };

  // Choose title/subtitle based on state
  let title = "Paused";
  let subtitle = "Press P to continue";
  let primaryLabel = "Resume";
  let onPrimary = props.onResume;
  let showNextLevel = false;

  if (props.levelCleared) {
    title = "Level Cleared!";
    subtitle = "Great job — ready for the next one?";
    primaryLabel = "Next Level (Enter)";
    onPrimary = props.onNextLevel;
    showNextLevel = true;
  }

  if (props.over) {
    title = "Game Over";
    subtitle = "Try again and beat your score.";
    primaryLabel = "Restart (R)";
    onPrimary = props.onRestart;
    showNextLevel = false;
  }

  const statsBlock = React.createElement(
    "div",
    { style: statsStyle, role: "group", "aria-label": "Stats" },
    React.createElement(
      "div",
      null,
      React.createElement("div", { style: { opacity: 0.7, fontSize: 12 } }, "Level"),
      React.createElement("div", { style: { fontWeight: 700 } }, String(props.level + 1))
    ),
    React.createElement(
      "div",
      null,
      React.createElement("div", { style: { opacity: 0.7, fontSize: 12 } }, "Score"),
      React.createElement("div", { style: { fontWeight: 700 } }, props.score.toLocaleString())
    ),
    React.createElement(
      "div",
      null,
      React.createElement("div", { style: { opacity: 0.7, fontSize: 12 } }, "Lives"),
      React.createElement("div", { style: { fontWeight: 700 } }, String(props.lives))
    )
  );

  const buttons = React.createElement(
    "div",
    { style: btnRowStyle },
    // Primary
    React.createElement(
      "button",
      {
        type: "button",
        style: primaryBtn,
        onClick: onPrimary,
        autoFocus: true,
      },
      primaryLabel
    ),
    // Secondary: Resume (if paused) or Restart (if cleared/over)
    !props.paused
      ? React.createElement(
          "button",
          {
            type: "button",
            style: secondaryBtn,
            onClick: props.onRestart,
            title: "Restart the game",
          },
          "Restart"
        )
      : React.createElement(
          "button",
          {
            type: "button",
            style: secondaryBtn,
            onClick: props.onResume,
            title: "Resume the game",
          },
          "Resume"
        ),
    // Optional Next Level button (explicit)
    showNextLevel &&
      React.createElement(
        "button",
        {
          type: "button",
          style: secondaryBtn,
          onClick: props.onNextLevel,
          title: "Go to next level",
        },
        "Next Level"
      )
  );

  const card = React.createElement(
    "div",
    { style: cardStyle, className: props.className, role: "dialog", "aria-modal": true },
    React.createElement("h2", { style: titleStyle }, title),
    React.createElement("p", { style: subtitleStyle }, subtitle),
    statsBlock,
    buttons,
    React.createElement(
      "div",
      { style: { marginTop: 12, opacity: 0.65, fontSize: 12 } },
      // Hints row
      React.createElement(
        "span",
        null,
        props.paused ? "P – resume" : props.over ? "R – restart" : "Enter – next level"
      ),
      " · ",
      React.createElement("span", null, "←/→ – move"),
      " · ",
      React.createElement("span", null, "Esc – pause")
    )
  );

  return React.createElement("div", { style: rootStyle }, card);
}
