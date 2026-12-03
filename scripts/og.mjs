// Generates public/og.png (1200×630 social preview) at build time.
import { mkdir, writeFile } from "node:fs/promises";
import { createElement as h } from "react";
import { ImageResponse } from "next/og.js";

const box = (style, ...children) => h("div", { style: { display: "flex", ...style } }, ...children);

const img = new ImageResponse(
  box(
    {
      width: "100%",
      height: "100%",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: 72,
      background: "radial-gradient(circle at 85% 10%, rgba(0,255,255,0.22), #080e21 55%)",
      color: "white",
    },
    box(
      { alignItems: "center", gap: 16, fontSize: 30 },
      box(
        { width: 34, height: 34, border: "2px solid white", borderRadius: 4, alignItems: "center", justifyContent: "center", color: "#00ffff", fontSize: 30 },
        "+",
      ),
      "UnityPlus Networks Limited",
    ),
    box(
      { flexDirection: "column", fontSize: 92, lineHeight: 1, letterSpacing: -4 },
      h("span", null, "Privacy,"),
      h("span", { style: { color: "#00ffff" } }, "engineered"),
      h("span", null, "in Britain."),
    ),
    box({ fontSize: 22, color: "#8993a4", letterSpacing: 2 }, "REGISTERED IN ENGLAND AND WALES"),
  ),
  { width: 1200, height: 630 },
);

await mkdir(new URL("../public/", import.meta.url), { recursive: true });
await writeFile(new URL("../public/og.png", import.meta.url), Buffer.from(await img.arrayBuffer()));
console.log("og.png written");
