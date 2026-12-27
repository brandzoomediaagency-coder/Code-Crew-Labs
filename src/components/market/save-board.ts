type Colours = { ground: string; letters: string; shade: string; line: string };

/** Draws the visitor's board as a picture, on the device, and offers it to the phone's share sheet. Nothing is uploaded. */
export async function saveBoard(face: HTMLElement, name: string, credit: string): Promise<"shared" | "saved" | "closed"> {
  const css = getComputedStyle(face);
  const c: Colours = { ground: css.backgroundColor, letters: css.getPropertyValue("--letters").trim(), shade: css.getPropertyValue("--shade").trim(), line: css.getPropertyValue("--line").trim() };
  const letters = face.querySelector(".painted")!;
  const { fontFamily, fontWeight } = getComputedStyle(letters);
  const lines = [...letters.querySelectorAll<HTMLElement>("[data-line]")].map((l) => l.dataset.line ?? "");
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 630;
  const g = canvas.getContext("2d")!;
  g.fillStyle = "#dbe6e2"; g.fillRect(0, 0, 1200, 630);
  g.fillStyle = "#0b1b2a33"; g.beginPath(); g.moveTo(1130, 110); g.lineTo(1154, 152); g.lineTo(1154, 542); g.lineTo(94, 542); g.lineTo(70, 500); g.fill();
  g.fillStyle = "#0b1b2a"; g.fillRect(70, 110, 1060, 390);
  g.fillStyle = c.ground; g.fillRect(80, 120, 1040, 370);
  g.strokeStyle = c.line; g.lineWidth = 10; g.strokeRect(102, 142, 996, 326);
  g.textAlign = "center"; g.textBaseline = "alphabetic";
  const font = (s: number) => `${fontWeight} ${s}px ${fontFamily}`;
  g.font = font(100);
  const inks = lines.map((l) => { const m = g.measureText(l); return { w: m.width / 100, up: m.actualBoundingBoxAscent / 100, down: m.actualBoundingBoxDescent / 100 }; });
  // Where each line stands under the first. Marks below one line never touch the next.
  const steps = inks.reduce<number[]>((at, ink, i) => [...at, i ? at[i - 1] + Math.max(1.12, inks[i - 1].down + ink.up + 0.08) : 0], []);
  const tall = inks[0].up + steps[steps.length - 1] + inks[inks.length - 1].down;
  const size = Math.min(900 / Math.max(...inks.map((ink) => ink.w)), lines.length > 1 ? 132 : 210, 262 / tall);
  g.font = font(size);
  lines.forEach((l, i) => {
    const y = 305 + size * (inks[0].up - tall / 2 + steps[i]);
    g.fillStyle = c.shade;
    for (let d = 1; d <= 10; d++) g.fillText(l, 600 + d * size * 0.005, y + d * size * 0.0087);
    g.fillStyle = c.letters;
    g.fillText(l, 600, y);
  });
  g.fillStyle = "#0b1b2a"; g.font = `600 26px ${getComputedStyle(document.body).fontFamily}`;
  g.fillText(credit, 600, 588);
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/png"));
  if (!blob) return "closed";
  const file = new File([blob], "my-board.png", { type: "image/png" });
  if (navigator.canShare?.({ files: [file] }) && matchMedia("(pointer: coarse)").matches) {
    try { await navigator.share({ files: [file], title: name }); return "shared"; } catch { return "closed"; }
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = file.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  return "saved";
}
