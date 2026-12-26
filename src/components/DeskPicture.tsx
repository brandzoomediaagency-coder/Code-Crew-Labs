import { DeskVideo } from "./DeskVideo";

export function DeskPicture() {
  return (
    <div className="desk-picture">
      <picture>
        <source media="(min-width: 900px)" srcSet="/clipgenius/desk-wide.webp" />
        <img src="/clipgenius/desk-tall.webp" alt="ClipGenius AI open on a laptop, with a finished vertical clip playing on a phone beside it" width={1000} height={1000} loading="lazy" decoding="async" />
      </picture>
      <DeskVideo />
    </div>
  );
}
