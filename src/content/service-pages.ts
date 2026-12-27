/** Each service explains itself in the shape that suits it. */
export type Detail =
  | { kind: "table"; title: string; intro: string; head: readonly string[]; rows: readonly (readonly string[])[] }
  | { kind: "steps"; title: string; intro: string; steps: readonly string[] }
  | { kind: "lists"; title: string; intro: string; lists: readonly { name: string; items: readonly string[] }[] };

export type ServicePage = {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  answer: string;
  message: string;
  get: readonly (readonly [string, string])[];
  detail: Detail;
  skip: { title: string; text: string };
  built: string;
  questions: readonly { q: string; a: string }[];
};

/** In the order of the menu. */
export const servicePages: readonly ServicePage[] = [
  {
    slug: "android-apps",
    name: "Android apps",
    title: "Android app development in Kotlin",
    description: "Android apps in Kotlin and Jetpack Compose, in Hindi and English, made to work on weak networks. Built in New Delhi by a team with its own app.",
    h1: "Android apps for things people do every day.",
    answer: "We design and build Android apps in Kotlin, the language Google recommends for Android. We are also building an app of our own, BhaktiNagari, with the same tools.",
    message: "Hello, I need an Android app.",
    get: [
      ["Screens before code", "You see and approve every main screen on your phone before we build it."],
      ["Useful without a network", "What can work on the phone itself does. The rest waits politely and tries again."],
      ["Hindi and English", "Both languages planned from the first day, not squeezed in later."],
      ["Help with the Play Store", "We prepare the listing, the test build and the release. The developer account stays in your name."],
      ["Reminders people keep on", "Sent only when they help, and easy to switch off."],
    ],
    detail: {
      kind: "lists",
      title: "Start with less",
      intro: "A small app that does one thing well gets used. The rest can follow once you see how people use it.",
      lists: [
        { name: "Put in the first version", items: ["The one thing people will open it for", "Sign-in, only if the app needs to know who they are", "A way to reach you", "Basic numbers, so you know what gets used"] },
        { name: "Leave for later", items: ["Points and rewards", "Chat inside the app", "Themes and settings nobody asked for", "Anything you added because another app has it"] },
      ],
    },
    skip: {
      title: "When a website is the better choice",
      text: "If people will use it once or twice a year, build a website. Nobody installs an app for one visit, and a website opens straight from a WhatsApp link.",
    },
    built: "Built with Kotlin and Jetpack Compose, Google's own tools for Android. The code is yours, and any Android developer can read it.",
    questions: [
      { q: "Do you make iPhone apps?", a: "We build for Android. If you need an iPhone app too, tell us on the call and we will say honestly whether we are the right team." },
      { q: "How does the app get on the Play Store?", a: "Through a developer account in your name. Google asks for some checks first, and we have listed them on our page about app development in Delhi." },
      { q: "What happens after launch?", a: "Android changes every year, so an app needs updates. You can keep us for support or hand the code to your own developer." },
      { q: "Can the app share data with my website or CRM?", a: "Yes. They can use the same accounts, products and orders, so nothing is typed twice." },
    ],
  },
  {
    slug: "business-websites",
    name: "Business websites",
    title: "Business website design in New Delhi",
    description: "Business websites designed for the phone first, with WhatsApp in one tap. Built in New Delhi. You own the code and the domain.",
    h1: "Business websites, built to get you messages.",
    answer: "We design and build websites for small and growing businesses in India. Customers see what you do and reach you on WhatsApp or by phone in one tap.",
    message: "Hello, I need a website for my business.",
    get: [
      ["Pages in your words", "We draft the text from what you tell us, in the language your customers use. You correct it and approve it."],
      ["The phone comes first", "We design the phone screen before the desktop, and test it on slow connections."],
      ["Contact in one tap", "WhatsApp, call and map buttons sit where people need them, on every page."],
      ["Ready for Google", "Clear page titles, fast pages and a sitemap, so Google can read everything. Nobody can promise you a ranking, and we do not."],
      ["Simple to change", "Send us the change, or ask us to set it up so you can edit it yourself."],
    ],
    detail: {
      kind: "table",
      title: "What each page is for",
      intro: "Most small businesses need four kinds of page. Each one has a single job.",
      head: ["Page", "Its job"],
      rows: [
        ["Home", "Say what you do and where, on the first screen."],
        ["Services", "One page for each service, because people search for one thing at a time."],
        ["About", "Show who they are dealing with. Real photos of your shop or team work best."],
        ["Contact", "Map, opening hours, WhatsApp and phone, with nothing in the way."],
      ],
    },
    skip: {
      title: "When you do not need us yet",
      text: "If you only want your address, hours and phone number online, start with a Google Business Profile. You can set it up yourself. Come to us when you want to explain what you do.",
    },
    built: "Built with Next.js, the same tool as this website. Pages are prepared in advance, so they open quickly on mobile data. It is widely used, so another developer can take over at any time.",
    questions: [
      { q: "Can you redo my existing website?", a: "Yes. We look at what works today, keep the pages people already find on Google, and rebuild the rest." },
      { q: "Do I need to buy a domain first?", a: "No. We help you buy one in your own name. If you already have one, we use it." },
      { q: "Can the website be in Hindi?", a: "Yes. We can build it in Hindi, in English, or in both with a switch between them." },
      { q: "How many pages do I need?", a: "Often fewer than you think. One good page is a fine start, and you can add more later without starting again." },
    ],
  },
  {
    slug: "online-stores",
    name: "Online stores",
    title: "Online store development for makers and sellers",
    description: "Your own online store with product pages, cart, checkout and one list of orders. Built in New Delhi. The customers and the code belong to you.",
    h1: "Your own online store, under your own name.",
    answer: "We build online stores for makers and sellers who want orders straight from their customers. You get product pages, a cart, checkout, and one place to see every order.",
    message: "Hello, I need an online store.",
    get: [
      ["Product pages that answer questions", "Photos, sizes, materials and stock, so people do not have to message you to ask."],
      ["Checkout your customers trust", "Online payment, cash on delivery, or an order on WhatsApp. You choose which to offer."],
      ["Products and stock", "Add a product, change a photo or mark something sold out, from your phone."],
      ["Every order in one list", "Name, address, items and status together. No more searching through chats."],
      ["Your own customers", "The customer list belongs to you, not to a marketplace."],
    ],
    detail: {
      kind: "steps",
      title: "What happens after someone taps Buy",
      intro: "This is the part that decides whether a store runs smoothly, so we plan it with you first.",
      steps: [
        "The customer checks the cart and enters an address.",
        "They pay online or choose cash on delivery.",
        "Online payments go through a payment gateway to your own bank account.",
        "You get a message that an order has arrived.",
        "You pack it and mark it as sent.",
        "The customer sees that it is on the way.",
      ],
    },
    skip: {
      title: "When you do not need a store yet",
      text: "If you sell a few products to people you know, a catalogue on WhatsApp Business may be enough. A store makes sense when you keep answering the same questions, or when strangers start to buy.",
    },
    built: "Some shops do better on a ready platform such as Shopify, others on a custom store. We tell you which suits you, and what you give up with each, before any work starts.",
    questions: [
      { q: "Who receives the money?", a: "You do. The payment gateway account is opened in your business's name. We connect it and test it with you." },
      { q: "What should I keep ready?", a: "A list of products, clear photos, your return policy, and the business papers the payment gateway asks for." },
      { q: "Can I still sell on Amazon or Flipkart?", a: "Yes. Your store is separate. Many people use a marketplace to be found and their own store for repeat customers." },
      { q: "How many products can it hold?", a: "You can start with ten and grow to thousands. We plan the categories and search with that in mind." },
    ],
  },
  {
    slug: "web-apps",
    name: "Web apps",
    title: "Web app development in New Delhi",
    description: "Web apps for bookings, orders, fees and daily work. They open in any browser, with a login for you, your staff and your customers. Built in New Delhi.",
    h1: "Your own software, opened in a browser.",
    answer: "We build web apps around the way you already work: bookings, orders, fees or job lists. You, your staff and your customers sign in from a phone or a computer. There is nothing to install.",
    message: "Hello, I need a web app for my business.",
    get: [
      ["Made around your work", "We write down your steps first. The screens follow them, in the words you use."],
      ["A login for each person", "You see everything, staff see their own work, and customers see only what is theirs."],
      ["On the phone and on the computer", "The same tool at the counter and in the office. Nobody carries a file from one to the other."],
      ["Always the latest version", "When one person changes something, everyone sees it."],
      ["Your data can leave with you", "Export your lists to Excel whenever you want."],
    ],
    detail: {
      kind: "table",
      title: "Five jobs a web app can take over",
      intro: "Most people start with one of these and add the next when the first one runs well.",
      head: ["The job", "What the web app does"],
      rows: [
        ["Bookings", "Customers pick a time that is free. You see the whole day in one list."],
        ["Fees and dues", "Who has paid, who has not, and a receipt in one tap."],
        ["Orders and stock", "Each order goes from new to packed to sent, and the stock goes down with it."],
        ["Jobs and repairs", "One card for each job, with photos, the person and the date."],
        ["A login for customers", "They check their own orders, papers or visits, without calling you."],
      ],
    },
    skip: {
      title: "When ready software is enough",
      text: "If a product you can buy already does your work, buy it. Come to us when you keep bending your work to fit the software, or when you copy the same things between two of them.",
    },
    built: "Built with React and a standard SQL database. It runs in any browser, and another developer who knows these tools can take over at any time.",
    questions: [
      { q: "What is the difference between a website and a web app?", a: "A website tells people about you. A web app does work: someone signs in, enters something, and gets something back." },
      { q: "Do I need an Android app as well?", a: "Often not at first, because a web app opens on a phone too. If people use it every day, an app can follow and share the same data." },
      { q: "Does it work without internet?", a: "It needs a connection. If your network drops often, tell us on the call, and we will plan what can be kept on the phone until it is back." },
      { q: "Can customers pay in it?", a: "Yes, through a payment gateway in your business's name. We connect it and test it with you." },
    ],
  },
  {
    slug: "dashboards",
    name: "Dashboards",
    title: "Business dashboard development",
    description: "One screen with today's sales, orders, dues and stock, taken from the tools you already use. Custom dashboards, built in New Delhi.",
    h1: "See your whole business on one screen.",
    answer: "We build dashboards that show sales, orders, dues and stock as they stand now. The numbers come from the tools you already use, so nobody has to type a report.",
    message: "Hello, I need a dashboard for my business.",
    get: [
      ["Your numbers, in your order", "We ask what you check every day and put that on top. The rest is one tap away."],
      ["On your phone", "Open it at home, in the shop or on the road."],
      ["A warning in time", "Low stock, a late payment or an unusually quiet day is marked, so you see it first."],
      ["Branches side by side", "Compare shops, people or months without joining sheets by hand."],
      ["Only the people you choose", "You decide who can open it, and which numbers each person sees."],
    ],
    detail: {
      kind: "lists",
      title: "Start with the numbers that change your day",
      intro: "A screen with forty numbers is one more register. A few good ones on top are enough.",
      lists: [
        { name: "Look at every day", items: ["Sales and orders today", "Money still to collect", "Stock that is running out", "Enquiries nobody has answered"] },
        { name: "Look at once a month", items: ["Products that sell best and slowest", "Sales of each branch or person", "Costs against last month"] },
      ],
    },
    skip: {
      title: "When you do not need a dashboard yet",
      text: "If you check one number a day and you know where to find it, keep doing that. Come to us when the numbers sit in three places and never agree.",
    },
    built: "Built with React on a standard SQL database. The numbers are read from your tools as they change, or at set times, whichever the tool allows.",
    questions: [
      { q: "How fresh are the numbers?", a: "It depends on where they come from. Some tools share every change at once, others once an hour or once a day. The screen always shows the time of the last update." },
      { q: "All my data is in Excel. Is that a problem?", a: "No. We can read the sheet as it is, or bring it in once and give you a simple form from then on." },
      { q: "Can you connect my billing software?", a: "Often, yes. It depends on whether the software lets other tools read its data. We check that first and tell you before any work starts." },
      { q: "Can my accountant see only some of it?", a: "Yes. Each person signs in and sees what you have allowed." },
    ],
  },
  {
    slug: "web-apps-and-crm",
    name: "CRM",
    title: "Web apps and custom CRM development",
    description: "Custom CRMs and web apps for teams running on Excel, paper and WhatsApp. Leads, clients and follow-ups in one place. Built in New Delhi.",
    h1: "A CRM that replaces the register.",
    answer: "A CRM is one list of everyone who has asked, bought or should be called back. We build yours to follow the way you already work, and your team opens it in a browser.",
    message: "Hello, I need a CRM for my business.",
    get: [
      ["Your stages, your words", "If you say enquiry, site visit and booking, the screen says the same."],
      ["The right access for each person", "The owner sees everything. Staff see the work that is theirs."],
      ["No forgotten follow-ups", "Each lead shows who should call next, and when."],
      ["Reports without typing", "The numbers come from the daily work, so nobody fills in a sheet at the end of the month."],
      ["Your old data comes with you", "We bring in what you have in Excel and check it with you."],
    ],
    detail: {
      kind: "table",
      title: "What changes for your team",
      intro: "The work stays the same. The searching and the double entry go away.",
      head: ["Now", "After"],
      rows: [
        ["Leads spread over several WhatsApp chats", "One list, with one person responsible for each lead"],
        ["“Who spoke to this client last?”", "Every call and note on the client's own page"],
        ["One Excel file that everyone edits", "Each person updates their own work, at the same time"],
        ["Reports typed by hand", "A report that is ready whenever you open it"],
      ],
    },
    skip: {
      title: "When a sheet is enough",
      text: "If two people share one list, a Google Sheet does the job. Come to us when people overwrite each other, or when nobody trusts the numbers any more.",
    },
    built: "Built with React and a standard SQL database. It runs in any browser, on a phone or a computer, and you can export your data at any time.",
    questions: [
      { q: "Will my staff be able to use it?", a: "We build around the steps they follow today and show them how it works. If a screen needs explaining twice, we change the screen." },
      { q: "Is our data safe?", a: "Everyone signs in, sees only what their role allows, and works over an encrypted connection. We set up backups and show you how to restore one." },
      { q: "Can it send WhatsApp messages?", a: "It can open WhatsApp with the message already written. Automatic sending needs WhatsApp's business service, which has its own rules and charges. We explain both." },
      { q: "Can we start small?", a: "Yes. Start with the one list that causes the most trouble, and add the rest once your team is using it." },
    ],
  },
  {
    slug: "workflow-automation",
    name: "Workflow automation",
    title: "Workflow automation for small businesses",
    description: "Reminders, bills, reports and follow-ups that run by themselves, by rules you set. Workflow automation for small businesses, built in New Delhi.",
    h1: "The small daily jobs, done by themselves.",
    answer: "We connect the tools you use, so that a booking, an order or an enquiry starts the next steps on its own: the entry, the message, the reminder, the report. You set the rules.",
    message: "Hello, I want to automate some of our daily work.",
    get: [
      ["No copying", "An enquiry from your website goes into your list by itself, with the name, the number and the need."],
      ["Reminders on the right day", "For visits, dues and renewals. You choose how many days before."],
      ["Papers that fill themselves", "Bills, receipts and daily reports are made from what is already entered."],
      ["You keep the decisions", "Anything that needs a yes waits for yours."],
      ["It tells you when it stops", "If a step fails, you get a message and can finish it by hand."],
    ],
    detail: {
      kind: "table",
      title: "When this happens, that follows",
      intro: "You say the rule in plain words. We build it, and test it with your real cases.",
      head: ["When this happens", "This follows by itself"],
      rows: [
        ["Someone fills in the form on your website", "They are in your list, and the right person gets a message"],
        ["An order is paid", "The bill is made, and the stock goes down"],
        ["A visit or a class is tomorrow", "A reminder goes out today"],
        ["A payment is late", "You see it in the morning, with the message ready to send"],
        ["The day ends", "A short report is in your inbox"],
      ],
    },
    skip: {
      title: "When it is not worth it",
      text: "If a job comes up twice a month, do it by hand. Automation makes sense when the same small job comes back every day, or when forgetting it costs you a customer.",
    },
    built: "We use the connections your tools already offer and write the missing parts ourselves. The rules are written down in plain words, so you can always read what happens and when.",
    questions: [
      { q: "Can it send WhatsApp messages by itself?", a: "Yes, through WhatsApp's business service, which has its own rules and charges. Without it, the message is written for you and you press send. We explain both." },
      { q: "Which tools can you connect?", a: "Forms, email, Google Sheets, online stores, payment gateways, and most software that lets other tools in. We check yours before we promise anything." },
      { q: "What if it makes a mistake?", a: "We test it with your real cases first, and at the start you confirm each step. It runs alone only when you trust it." },
      { q: "Does it replace my staff?", a: "It takes over the copying and the reminding. Talking to your customers stays with your people." },
    ],
  },
];
