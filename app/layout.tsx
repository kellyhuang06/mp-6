import React from "react";
import "./globals.css";

export default function RootLayout({ children, }: 
 Readonly<{ children: React.ReactNode }> ) {
  return (
    <html lang="en">
        <body>
          <header style={{ padding: "20px 32px", background: "#2bb3b1", color: "#fff"}}>
            <h1 style ={{ fontSize: "1.75rem" }}>CS303 OAuth</h1>

          </header>
          <main style={{ flex: 1, display: "grid", placeItems:
            "center"}}>
          
          {children}
          </main>
          </body>
    </html>
  );
  
}
