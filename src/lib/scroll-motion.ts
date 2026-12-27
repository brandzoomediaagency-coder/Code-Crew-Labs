/**
 * GSAP is used for the two scenes that follow the scroll bar (M5 and M7) and for nothing else. It loads only when one
 * of them is about one screen away. Returns a function that stops everything and puts the finished state back.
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
  }, { rootMargin: "100% 0px" });
  near.observe(el);
  return () => { left = true; near.disconnect(); context?.revert(); };
}
