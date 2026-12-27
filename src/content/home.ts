/** Homepage headings and short texts. The lists come from their own files. `/llms.txt` and the Markdown homepage use the same words. */
export const home = {
  work: {
    h2: "Examples we built to show you",
    text: "Go in and try the website of each shop. The names, photos and prices inside are samples.",
    /** Used once a client has agreed in writing. */
    clients: "Client websites you can open",
    clientsText: "Each one is live. Open it on your own phone.",
    all: "See all our work",
  },
  build: { h2: "What we build, and what it replaces", today: "Today", then: "On the screen" },
  cost: {
    h2: "You know the cost before we start.",
    text: "We talk once, then write down what will be built, what will not, and the cost. Work starts only after you say yes.",
    time: "The same document has the timeline. It depends mostly on the number of screens and on how soon your text and photos are ready.",
  },
  apps: {
    h2: "We build our own apps too.",
    text: "Both are still in development.",
    bhakti: { line: "A daily prayer app for Android, in Hindi and English.", link: "See BhaktiNagari", missing: "Real screens of BhaktiNagari go here" },
    clip: { line: "Cross out words in the transcript, and the video is cut to match.", link: "See ClipGenius AI", editor: "The ClipGenius AI editor: the transcript of a video on the left with some words crossed out, the vertical clip in the middle, and the timeline below", video: "A short vertical clip about the three hearts of an octopus, with captions, made with ClipGenius AI" },
  },
  process: "How your project comes together.",
  questions: "Questions people ask first.",
  evening: {
    ready: "is ready to go online.",
    h2: "Three taps, and your message is ready to send.",
  },
} as const;

export const closing = {
  h2: "Tell us what you want to build.",
  text: "One message is enough to start. We ask the rest on a call.",
  form: "Use the form",
} as const;

export const quoteLabel = "Get a quote on WhatsApp";
