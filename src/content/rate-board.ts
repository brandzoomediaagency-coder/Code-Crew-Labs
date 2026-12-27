/** The rate board while prices are not shown: what decides the cost. `price` stays empty until the owner gives one. */
export type Rate = { item: string; note: string; price?: string };

export const rateBoard = {
  title: "What decides the cost",
  head: ["Item", "What changes it", "Price"],
  rows: [
    { item: "Pages and screens", note: "One page costs less than ten" },
    { item: "Selling online", note: "How many products, cart and checkout" },
    { item: "Logins and stages", note: "Who uses it, and what each person may see" },
    { item: "Languages", note: "English, Hindi or both" },
    { item: "Text and photos", note: "Ready to use, or still to be collected" },
    { item: "Hosting and domain", note: "Yours already, or set up by us" },
  ] as readonly Rate[],
  aside: {
    title: "You know the cost before we start.",
    text: "We talk once, then write down what will be built, what will not, and the cost. Work starts only after you say yes.",
  },
} as const;
