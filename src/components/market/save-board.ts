type Colours = { ground: string; letters: string; shade: string; line: string };

/** Draws the visitor's board as a picture, on the device, and offers it to the phone's share sheet. Nothing is uploaded. */
export async function saveBoard(face: HTMLElement, name: string): Promise<"shared" | "saved" | "closed"> {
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
  const widest = Math.max(...lines.map((l) => g.measureText(l).width / 100));
  const size = Math.min(900 / widest, lines.length > 1 ? 132 : 210);
  g.font = font(size);
  lines.forEach((l, i) => {
    const y = 305 + size * 0.32 + (i - (lines.length - 1) / 2) * size * 1.12;
    g.fillStyle = c.shade;
    for (let d = 1; d <= 10; d++) g.fillText(l, 600 + d * size * 0.005, y + d * size * 0.0087);
    g.fillStyle = c.letters;
    g.fillText(l, 600, y);
  });
  g.fillStyle = "#0b1b2a"; g.font = `600 26px ${getComputedStyle(document.body).fontFamily}`;
  g.fillText("Preview by Code Crew Labs", 600, 588);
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
