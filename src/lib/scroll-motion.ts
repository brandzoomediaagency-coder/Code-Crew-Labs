/**
 * GSAP is used for the two scenes that follow the scroll bar (M5 and M7) and for nothing else. It loads only when the
 * visitor has begun to scroll and one of them is about half a screen away, so the first screen never waits for it.
 * Returns a function that stops everything and puts the finished state back.
 */
type Gsap = (typeof import("gsap"))["gsap"];

export function scrollMotion(el: Element, make: (gsap: Gsap) => void): () => void {
  let context: { revert: () => void } | undefined;
  let left = false;
  const near = new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting) return;
    near.disconnect();
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
    if (left) return;
    gsap.registerPlugin(ScrollTrigger);
    context = gsap.context(() => make(gsap), el);
  }, { rootMargin: "50% 0px" });
  const watch = () => near.observe(el);
  if (scrollY > 0) watch();
  else addEventListener("scroll", watch, { once: true, passive: true });
  return () => { left = true; removeEventListener("scroll", watch); near.disconnect(); context?.revert(); };
}
