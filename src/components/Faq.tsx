import { faqs } from "@/content/faqs";
import { home } from "@/content/home";

export function Faq() {
  return (
    <section id="questions" className="bg-white py-20 md:py-32">
      <div className="wrap grid gap-8 md:grid-cols-[4fr_7fr] md:gap-16">
        <h2>{home.questions}</h2>
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
