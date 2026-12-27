const set = (ext: string) => `/clipgenius/editor-960.${ext} 960w, /clipgenius/editor-1440.${ext} 1440w`;

/** The ClipGenius editor, a real screenshot. `first` is for the page where it is the first thing seen. */
export function EditorShot({ alt, sizes, first = false }: { alt: string; sizes: string; first?: boolean }) {
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img src="/clipgenius/editor-1440.webp" srcSet={set("webp")} sizes={sizes} alt={alt} width={1440} height={900} loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : undefined} decoding="async" />
    </picture>
  );
}
