import React from "react";

export default function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        padding: 40,
        background: "#fffaf0",
        border: "1px solid #e6d8b8",
        borderRadius: 12,
      }}
    >
      <h2 style={{ fontSize: "1.5rem" }}>{title}</h2>
      {children}
    </div>
  );
}