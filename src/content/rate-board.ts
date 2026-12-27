/** The rate board while prices are not shown: what decides the cost. `price` stays empty until the owner gives one. */
export type Rate = { item: string; note: string; /** Opens when the row is pointed at or tapped. */ tell: string; price?: string };

export const rateBoard = {
  title: "What decides the cost",
  head: ["Item", "What changes it", "Price"],
  rows: [
    { item: "Pages and screens", note: "One page costs less than ten", tell: "Tell us what a customer must find." },
    { item: "Selling online", note: "How many products, cart and checkout", tell: "Tell us how many products you have." },
    { item: "Logins and stages", note: "Who uses it, and what each person may see", tell: "Tell us who will log in." },
    { item: "Languages", note: "English, Hindi or both", tell: "Tell us what your customers read." },
    { item: "Text and photos", note: "Ready to use, or still to be collected", tell: "Photos from your phone are a good start." },
    { item: "Hosting and domain", note: "Yours already, or set up by us", tell: "Tell us if you already own a domain." },
  ] as readonly Rate[],
} as const;
