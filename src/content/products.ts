/** Facts checked in each product's code. See docs/portfolio.md before changing a claim. */
/** Wallpapers from the app itself, in the order of a day. 600 x 1067. */
export const wallpapers = [
  { src: "/bhaktinagari/dawn-temple.webp", alt: "A temple with a red flag, in the first light of the morning" },
  { src: "/bhaktinagari/dawn-arghya.webp", alt: "A person offering water to the rising sun" },
  { src: "/bhaktinagari/dusk-tulsi.webp", alt: "A tulsi plant with a lamp at dusk" },
  { src: "/bhaktinagari/night-diya.webp", alt: "A lit diya with marigold petals" },
  { src: "/bhaktinagari/night-ghat.webp", alt: "Lamps floating on the Ganga at a ghat, at night" },
] as const;

export type ProductPage = {
  slug: string;
  name: string;
  hindi?: string;
  kind: string;
  /** Shown everywhere the product is named. */
  status: string;
  title: string;
  description: string;
  h1: string;
  answer: string;
  message: string;
  facts: readonly (readonly [string, string])[];
  /** Checked in the code. `works` can be tried today, `open` cannot. */
  works: readonly string[];
  open: readonly string[];
  lessons: { title: string; items: readonly (readonly [string, string])[] };
  tech: string;
};

export const bhaktiGroups = [
  { name: "Pray", tools: ["Mala counter", "Darshan", "Bhajans", "My Tulsi", "Laddu Gopal"] },
  { name: "Know the day", tools: ["Panchang", "Rashifal", "Aaj Ki Bhakti", "Stories"] },
  { name: "Share", tools: ["Wallpapers", "Ringtones", "Status maker"] },
  { name: "Keep", tools: ["Private diary"] },
] as const;

export const clipSteps = [
  ["Add a long video", "An interview, a lesson, a podcast."],
  ["It writes the transcript", "On your own computer, not on a website."],
  ["It suggests moments", "With a score for each. The score is an estimate, not a promise of views."],
  ["You cut by crossing out words", "Remove a sentence from the text and it goes from the video."],
  ["You export", "A vertical 1080 × 1920 video with captions, and a subtitle file."],
] as const;

export const products: readonly ProductPage[] = [
  {
    slug: "bhaktinagari",
    name: "BhaktiNagari",
    hindi: "भक्तिनगरी",
    kind: "Android app",
    status: "In development",
    title: "BhaktiNagari, a daily prayer app for Android",
    description: "BhaktiNagari is our Android app for daily prayer, in Hindi and English. Mala counter, panchang, rashifal, darshan and a private diary. In development.",
    h1: "BhaktiNagari, one app for the whole day of prayer.",
    answer: "BhaktiNagari is our own Android app. It brings the mala, the panchang, darshan, stories and a private diary together, in Hindi and English.",
    message: "Hello, I saw BhaktiNagari on your website and I want to talk about an app.",
    facts: [
      ["Works without internet", "The panchang and rashifal are worked out on the phone itself."],
      ["The diary stays private", "Each entry is encrypted on the phone before it is saved."],
      ["Two languages", "Use the app in Hindi or in English."],
      ["Older phones too", "It runs on Android 8 and newer."],
    ],
    works: [
      "Mala counter and darshan",
      "Panchang and rashifal, without internet",
      "Stories in two languages",
      "Wallpapers, ringtones and the status maker",
      "My Tulsi, Laddu Gopal and Aaj Ki Bhakti",
      "The private diary",
    ],
    open: ["Sung bhajans. The player works, the recordings are still to come.", "Devotional videos. The player is ready, the videos are not.", "The release on the Play Store."],
    lessons: {
      title: "What it means for your app",
      items: [
        ["Plan for no network", "The most useful screens should open in a lift, on a train and in a village."],
        ["Write both languages together", "Hindi needs more room and taller lines. A design made only for English breaks."],
        ["Ask for less", "The less an app knows about people, the less it can leak."],
      ],
    },
    tech: "Kotlin and Jetpack Compose. The website is built with Next.js and TypeScript.",
  },
  {
    slug: "clipgenius-ai",
    name: "ClipGenius AI",
    kind: "Desktop video tool",
    status: "In development",
    title: "ClipGenius AI, long videos into short clips",
    description: "ClipGenius AI turns long videos into short vertical clips with captions, on your own computer. Cut the video by editing its transcript. In development.",
    h1: "ClipGenius AI cuts long videos into short ones.",
    answer: "ClipGenius AI is our own video tool. It finds the parts of a long video worth sharing and turns them into vertical clips with captions, on your own computer.",
    message: "Hello, I saw ClipGenius AI on your website and I want to talk about a project.",
    facts: [
      ["Your video stays with you", "The video is never uploaded. If you add your own AI key, only the transcript text is sent to that AI service."],
      ["Works without an AI key", "Then it picks moments with simple rules, and says so on the screen."],
      ["Keeps the speaker in frame", "It follows faces when it turns a wide video into a tall one."],
      ["What it does not do", "It does not post to social media for you, and it is not on sale yet."],
    ],
    works: [
      "Reads MP4, MOV, MKV and WEBM files",
      "Writes the transcript on your own computer",
      "Suggests moments, with a score for each",
      "Cuts the video when you cut the words",
      "Captions, and a tall frame that follows faces",
      "Exports the video with a subtitle file",
    ],
    open: ["An installer that sets everything up in one go.", "Accounts and activation.", "Better captions in Hindi. Today they need more correcting than English ones."],
    lessons: {
      title: "What it means for your project",
      items: [
        ["Heavy work can stay local", "Not everything needs a server and a monthly bill."],
        ["Say what the software does not know", "The app labels its guesses as guesses. People trust it more."],
        ["Hide the hard part", "Editing text is easy. Behind it, the video, sound and captions all move together."],
      ],
    },
    tech: "React and TypeScript on the screen. Python, FastAPI, Whisper and FFmpeg behind it.",
  },
];
