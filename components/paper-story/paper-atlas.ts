/**
 * Draws the eight loose sheets used by the scene (bills, slips, stock counts)
 * onto one canvas, so no extra pictures have to be downloaded.
 */
export const ATLAS_COLUMNS = 4;
export const ATLAS_ROWS = 2;

const CELL_WIDTH = 448;
const CELL_HEIGHT = 640;

type Layout = "table" | "receipt" | "chart" | "form";

const SHEETS: {
  title: string;
  paper: string;
  ink: string;
  layout: Layout;
  stamp?: string;
}[] = [
  { title: "Purchase bill", paper: "#faf6eb", ink: "#14181b", layout: "table", stamp: "PAID" },
  { title: "Stock count", paper: "#dfe9f7", ink: "#1b2f57", layout: "table" },
  { title: "Truck slip", paper: "#f6e3a1", ink: "#4a3a08", layout: "receipt" },
  { title: "Attendance", paper: "#ffffff", ink: "#14181b", layout: "form" },
  { title: "Sales by month", paper: "#f3eddd", ink: "#16301f", layout: "chart" },
  { title: "IPO form", paper: "#d9efe9", ink: "#123f3b", layout: "form" },
  { title: "Payment due", paper: "#f9d8cb", ink: "#7a2410", layout: "receipt", stamp: "LATE" },
  { title: "Gift list", paper: "#fbf1f0", ink: "#5a1f1b", layout: "form" },
];

/** Repeatable "random" numbers, so the sheets look the same on every visit. */
function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

export function createPaperAtlas(fontFamily: string, titleFamily: string) {
  const canvas = document.createElement("canvas");
  canvas.width = CELL_WIDTH * ATLAS_COLUMNS;
  canvas.height = CELL_HEIGHT * ATLAS_ROWS;
  const context = canvas.getContext("2d");
  if (!context) return canvas;

  SHEETS.forEach((sheet, index) => {
    const random = createRandom(index * 977 + 41);
    const amount = () =>
      Math.round(400 + random() * 98000).toLocaleString("en-IN");
    const left = 40;
    const right = CELL_WIDTH - 40;

    context.save();
    context.translate(
      (index % ATLAS_COLUMNS) * CELL_WIDTH,
      Math.floor(index / ATLAS_COLUMNS) * CELL_HEIGHT
    );
    context.fillStyle = sheet.paper;
    context.fillRect(0, 0, CELL_WIDTH, CELL_HEIGHT);
    context.fillStyle = sheet.ink;
    context.strokeStyle = sheet.ink;
    context.textBaseline = "alphabetic";

    context.font = `600 46px ${titleFamily}`;
    context.fillText(sheet.title, left, 86);
    context.font = `400 20px ${fontFamily}`;
    context.globalAlpha = 0.7;
    context.fillText(`No. ${Math.round(100 + random() * 890)}`, left, 122);
    context.globalAlpha = 1;
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(left, 146);
    context.lineTo(right, 146);
    context.stroke();
    context.lineWidth = 1.5;

    if (sheet.layout === "table") {
      context.globalAlpha = 0.35;
      context.beginPath();
      for (let row = 0; row < 9; row += 1) {
        context.moveTo(left, 196 + row * 44);
        context.lineTo(right, 196 + row * 44);
      }
      for (const x of [left + 190, left + 262]) {
        context.moveTo(x, 146);
        context.lineTo(x, 548);
      }
      context.stroke();
      for (let row = 0; row < 8; row += 1) {
        const y = 182 + row * 44;
        context.globalAlpha = 0.5;
        context.fillRect(left, y - 12, 70 + random() * 100, 10);
        context.globalAlpha = 0.9;
        context.fillText(String(Math.round(1 + random() * 60)), left + 210, y);
        context.fillText(amount(), left + 276, y);
      }
    } else if (sheet.layout === "receipt") {
      for (let row = 0; row < 7; row += 1) {
        const y = 196 + row * 42;
        context.globalAlpha = 0.5;
        context.fillRect(left, y - 12, 90 + random() * 110, 10);
        context.globalAlpha = 0.9;
        context.textAlign = "right";
        context.fillText(amount(), right, y);
        context.textAlign = "left";
      }
      context.setLineDash([8, 8]);
      context.beginPath();
      context.moveTo(left, 490);
      context.lineTo(right, 490);
      context.stroke();
      context.setLineDash([]);
      context.globalAlpha = 1;
      context.font = `600 34px ${fontFamily}`;
      context.fillText("Total", left, 544);
      context.textAlign = "right";
      context.fillText(amount(), right, 544);
      context.textAlign = "left";
    } else if (sheet.layout === "chart") {
      for (let bar = 0; bar < 7; bar += 1) {
        const height = 60 + random() * 260;
        context.globalAlpha = bar % 3 === 1 ? 0.9 : 0.35;
        context.fillRect(left + bar * 54, 540 - height, 38, height);
      }
      context.globalAlpha = 1;
      context.fillRect(left, 540, right - left, 3);
    } else {
      for (let row = 0; row < 8; row += 1) {
        const y = 196 + row * 46;
        context.globalAlpha = 0.9;
        context.strokeRect(left, y - 20, 24, 24);
        if (random() > 0.4) {
          context.lineWidth = 4;
          context.beginPath();
          context.moveTo(left + 4, y - 9);
          context.lineTo(left + 11, y - 1);
          context.lineTo(left + 26, y - 24);
          context.stroke();
          context.lineWidth = 1.5;
        }
        context.globalAlpha = 0.45;
        context.fillRect(left + 46, y - 13, 120 + random() * 190, 10);
      }
    }

    if (sheet.stamp) {
      context.translate(CELL_WIDTH * 0.6, CELL_HEIGHT * 0.62);
      context.rotate(-0.24);
      context.globalAlpha = 0.85;
      context.fillStyle = context.strokeStyle = "#b93815";
      context.font = `700 62px ${fontFamily}`;
      context.textAlign = "center";
      context.fillText(sheet.stamp, 0, 22);
      context.lineWidth = 6;
      context.strokeRect(-104, -46, 208, 92);
    }
    context.restore();
  });

  return canvas;
}
