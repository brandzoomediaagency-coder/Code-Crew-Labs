import Image from "next/image";
import { wallpapers } from "@/content/products";

export function WallpaperStrip() {
  return (
    <div className="strip" tabIndex={0} role="group" aria-label="Wallpapers from the app">
      {wallpapers.map((w) => (
        <div key={w.src} className="phone">
          <Image src={w.src} alt={w.alt} width={360} height={760} sizes="(min-width: 900px) 250px, 56vw" />
        </div>
      ))}
    </div>
  );
}
