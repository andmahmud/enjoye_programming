import {
  Bot,
  BrainCircuit,
  Code2,
  Gem,
  ImagePlus,
  MessagesSquare,
  MousePointer2,
  NotebookPen,
  Palette,
  Presentation,
  Telescope,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import type { SearchDoc } from "@/lib/types";

/**
 * "AI Tools Guide" content shown at /study-ai and /study-ai/tools/[slug].
 *
 * Product features and plans change often — keep descriptions to well-established
 * capabilities, avoid exact prices, and bump AI_TOOLS_REVIEWED when you re-check them.
 */
export const AI_TOOLS_REVIEWED = "December 2026";

export type AiToolCategory = "Chat assistants" | "Research & study" | "Coding" | "Design & media" | "Automation";

export const AI_TOOL_CATEGORIES: { name: AiToolCategory; description: string }[] = [
  { name: "Chat assistants", description: "General-purpose AI you talk to — writing, explaining, planning and problem solving." },
  { name: "Research & study", description: "Find sources, read documents faster and turn notes into study material." },
  { name: "Coding", description: "Write, understand and fix code faster inside your editor." },
  { name: "Design & media", description: "Create images, designs and presentations from a text description." },
  { name: "Automation", description: "Connect apps and let AI handle repetitive work automatically." },
];

export interface AiToolPrompt {
  title: string;
  prompt: string;
}

export interface AiTool {
  slug: string;
  name: string;
  maker: string;
  category: AiToolCategory;
  tagline: string;
  /** 2–3 sentence overview */
  overview: string;
  url: string;
  /** Official product logo in /public/ai-logos, shown to identify the tool. */
  logo: string;
  icon: LucideIcon;
  /** Tailwind gradient stops for the icon tile, e.g. "from-emerald-500 to-teal-600" */
  accent: string;
  bestFor: string[];
  /** Plain-language plan summary — no prices, they change too often */
  pricing: string;
  platforms: string[];
  gettingStarted: { title: string; detail: string }[];
  features: { title: string; detail: string }[];
  prompts: AiToolPrompt[];
  tips: string[];
  limitations: string[];
  /** Slugs of similar tools */
  related: string[];
}

export const aiTools: AiTool[] = [
  /* ------------------------------------------------------------------ */
  /*  Chat assistants                                                    */
  /* ------------------------------------------------------------------ */
  {
    slug: "chatgpt",
    logo: "/ai-logos/chatgpt.png",
    name: "ChatGPT",
    maker: "OpenAI",
    category: "Chat assistants",
    tagline: "The all-rounder AI assistant for writing, learning and everyday problems.",
    overview:
      "ChatGPT is a conversational AI assistant. You type (or speak) a request and it replies — explaining topics, writing and editing text, helping with code, analysing files and images, and generating pictures. It is the most widely used AI assistant and a great first tool to learn.",
    url: "https://chatgpt.com",
    icon: MessagesSquare,
    accent: "from-emerald-500 to-teal-600",
    bestFor: ["Explaining any topic step by step", "Writing emails, posts and CVs", "Brainstorming ideas", "Quick coding help"],
    pricing: "Free plan available. Paid plans add more usage, the most capable models and advanced features.",
    platforms: ["Web", "Android", "iOS", "Windows & macOS apps"],
    gettingStarted: [
      { title: "Create an account", detail: "Go to chatgpt.com and sign up with your Google, Microsoft or email account." },
      { title: "Start a new chat", detail: "Type your question in the message box at the bottom and press Enter. Keep one topic per chat so answers stay focused." },
      { title: "Give context", detail: "Tell it who you are and what you need, e.g. “I'm a beginner learning Flutter — explain like I'm new to programming.”" },
      { title: "Follow up", detail: "Don't accept the first answer. Ask “make it simpler”, “give an example”, “shorter please” or “explain the second step again”." },
      { title: "Use attachments", detail: "Click the + / paperclip button to upload a PDF, screenshot or image and ask questions about it." },
      { title: "Organise your work", detail: "Use Projects (where available) to keep chats and files for one course or project together." },
    ],
    features: [
      { title: "File & image understanding", detail: "Upload PDFs, spreadsheets, screenshots or photos of notes and ask it to summarise, explain or extract information." },
      { title: "Voice mode", detail: "Talk to it in the mobile app — useful for practising spoken English or learning while walking." },
      { title: "Image generation", detail: "Describe an image and it creates it — posters, thumbnails, illustrations and edits of your own images." },
      { title: "Web search", detail: "It can search the web for recent information and show the sources it used." },
      { title: "Custom GPTs", detail: "Ready-made assistants for specific jobs (tutors, writing coaches, coding helpers), or build your own." },
      { title: "Memory & custom instructions", detail: "Tell it once about your goals and preferred style, and it remembers across chats (you can turn this off)." },
    ],
    prompts: [
      {
        title: "Learn a topic from zero",
        prompt:
          "আমি একজন beginner। Flutter এ State Management কী, কেন দরকার — সহজ বাংলায় একটা বাস্তব উদাহরণ দিয়ে বুঝিয়ে দাও। শেষে আমাকে ৩টা প্রশ্ন করো যাতে বুঝি আমি শিখেছি কিনা।",
      },
      {
        title: "Write a professional email",
        prompt:
          "Write a short, polite email to a client named Rahim. I'm a Flutter developer and the app delivery will be 3 days late because of a payment gateway issue. Offer a small free extra feature as an apology. Keep it under 120 words.",
      },
      {
        title: "Turn notes into a study sheet",
        prompt:
          "Here are my class notes [paste notes]. Turn them into a one-page revision sheet: key terms with 1-line definitions, 5 important points, and 5 practice questions with answers at the end.",
      },
      {
        title: "Debug code",
        prompt:
          "This Dart code throws “Null check operator used on a null value” [paste code]. Explain why it happens in simple words, show the fixed code, and tell me how to avoid this error in future.",
      },
    ],
    tips: [
      "Use the formula Role + Task + Context + Format: “You are a Flutter teacher. Explain FutureBuilder to a beginner. I know basic Dart. Use bullet points and one code example.”",
      "Ask for step-by-step answers when learning, and for short answers when you just need a fact.",
      "Paste error messages exactly — the full text helps it find the real cause.",
      "Start a new chat when you change topic; long mixed chats make answers worse.",
      "Ask it to quiz you after an explanation — testing yourself is the fastest way to remember.",
    ],
    limitations: [
      "It can state wrong facts confidently (“hallucinations”) — verify important facts, numbers and policies.",
      "Don't paste passwords, API keys, bank details or private client data.",
      "For graded assignments, use it to learn and check your work — not to submit its answers as your own.",
    ],
    related: ["claude", "gemini", "microsoft-copilot"],
  },
  {
    slug: "claude",
    logo: "/ai-logos/claude.png",
    name: "Claude",
    maker: "Anthropic",
    category: "Chat assistants",
    tagline: "A thoughtful assistant that's great with long documents, writing and code.",
    overview:
      "Claude is an AI assistant known for careful, well-structured answers. It handles very long documents and conversations well, writes in a natural tone, and is strong at coding. Artifacts let it build small apps, documents and diagrams you can see and use right in the chat.",
    url: "https://claude.ai",
    icon: Bot,
    accent: "from-orange-500 to-amber-600",
    bestFor: ["Reading & summarising long PDFs", "Natural, polished writing", "Coding and code review", "Building small tools with Artifacts"],
    pricing: "Free plan available. Paid plans add more usage, the most capable models and features such as Claude Code.",
    platforms: ["Web", "Android", "iOS", "Windows & macOS apps"],
    gettingStarted: [
      { title: "Sign up", detail: "Visit claude.ai and create an account with Google or email." },
      { title: "Ask your first question", detail: "Type in the chat box. Claude works best when you explain your goal and your level, e.g. “I'm a final-year student…”." },
      { title: "Upload documents", detail: "Attach PDFs, Word files, code files or images with the paperclip button, then ask questions about them." },
      { title: "Try Artifacts", detail: "Ask it to “build a flashcard app for these 20 words” or “make a diagram of this process” — the result opens in a panel beside the chat." },
      { title: "Create a Project", detail: "Projects keep instructions and reference files for one subject or job, so every chat in it starts with that context." },
    ],
    features: [
      { title: "Long-document understanding", detail: "Upload a full book chapter, research paper or long contract and ask for a summary, key points or answers with quotes." },
      { title: "Artifacts", detail: "Claude can create interactive web pages, quizzes, charts, documents and diagrams that you can use, edit and share." },
      { title: "Projects", detail: "Group chats with shared instructions and files — great for a course, a client or a long-running app project." },
      { title: "Strong coding help", detail: "Explains code line by line, finds bugs, writes tests and refactors — and Claude Code works directly in your project folder." },
      { title: "Writing styles", detail: "Choose or create a style (concise, formal, explanatory) so answers match how you want to read or write." },
    ],
    prompts: [
      {
        title: "Summarise a long PDF",
        prompt:
          "I've attached a 40-page PDF on Firebase security rules. Give me: (1) a 10-line summary, (2) the 5 most important rules with a short example each, (3) common mistakes beginners make. Quote the relevant line for each point.",
      },
      {
        title: "Build a study tool",
        prompt:
          "Make an interactive flashcard app (as an artifact) with these 15 Dart keywords and their meanings. Add a 'shuffle' button and a score counter. [paste words]",
      },
      {
        title: "Code review",
        prompt:
          "Review this Flutter widget like a senior developer [paste code]. List problems by importance (bugs first, then performance, then readability) and show the improved code.",
      },
      {
        title: "বাংলায় ব্যাখ্যা",
        prompt: "REST API আর GraphQL এর মধ্যে পার্থক্য কী? একটা টেবিলে তুলনা করো আর বলো Flutter app এর জন্য কোনটা কখন ভালো।",
      },
    ],
    tips: [
      "Put long documents first and your question at the end — it gives better answers that way.",
      "Ask it to quote the exact sentences it relied on, so you can check the source yourself.",
      "Use Projects with a short instruction like “I'm learning Flutter; always give runnable code and explain it simply.”",
      "Ask for an artifact whenever you want something you can click and use, not just read.",
    ],
    limitations: [
      "Like every AI, it can be wrong — double-check facts, especially recent news, prices and laws.",
      "Free usage has limits that reset over time; long files use your allowance faster.",
      "Keep personal and confidential data out of chats unless your organisation allows it.",
    ],
    related: ["chatgpt", "gemini", "notebooklm"],
  },
  {
    slug: "gemini",
    logo: "/ai-logos/gemini.png",
    name: "Google Gemini",
    maker: "Google",
    category: "Chat assistants",
    tagline: "Google's AI assistant, connected to Gmail, Docs, Drive and YouTube.",
    overview:
      "Gemini is Google's AI assistant. Besides normal chat, it can work with your Google apps — find an email in Gmail, summarise a Google Doc or a YouTube video, and plan with Google Maps. If you already live in Google's ecosystem, Gemini saves a lot of switching.",
    url: "https://gemini.google.com",
    icon: Gem,
    accent: "from-blue-500 to-indigo-600",
    bestFor: ["Working with Gmail, Docs & Drive", "Summarising YouTube videos", "Deep research reports", "Android phone assistant"],
    pricing: "Free with a Google account. Paid Google AI plans add more capable models, more usage and Gemini inside Workspace apps.",
    platforms: ["Web", "Android (built in)", "iOS", "Inside Gmail, Docs, Sheets & Slides"],
    gettingStarted: [
      { title: "Open Gemini", detail: "Go to gemini.google.com (or open the Gemini app on Android) and sign in with your Google account." },
      { title: "Chat normally", detail: "Ask questions, get explanations, write and translate — just like other AI assistants." },
      { title: "Connect Google apps", detail: "In settings, turn on Apps/extensions such as Gmail, Drive, YouTube and Maps so Gemini can use them when you ask." },
      { title: "Mention an app", detail: "Use @ to point at an app, e.g. “@YouTube summarise this video: [link]” or “@Gmail find the invoice from last week”." },
      { title: "Try Deep Research", detail: "For a big question, choose Deep Research — Gemini browses many sources and writes a structured report with citations." },
    ],
    features: [
      { title: "Google apps integration", detail: "Search your Gmail, summarise Drive files, check Maps and pull YouTube content without leaving the chat." },
      { title: "Deep Research", detail: "Creates multi-page research reports from dozens of web sources, with links you can check." },
      { title: "Gems", detail: "Save custom assistants with your own instructions — e.g. a 'Dart tutor' or 'Bangla to English editor'." },
      { title: "Image creation & editing", detail: "Generate images or edit your own photos with text instructions." },
      { title: "Live conversation", detail: "Talk to Gemini by voice on your phone, or share your camera/screen to ask about what you see." },
    ],
    prompts: [
      {
        title: "Summarise a YouTube lesson",
        prompt:
          "@YouTube Summarise this tutorial into step-by-step notes with timestamps, then list the commands or code shown: [paste video link]",
      },
      {
        title: "Research report",
        prompt:
          "Research the best ways for a beginner in Bangladesh to earn from app development in 2027: AdMob, freelancing, selling templates and client work. Compare effort, income potential and first steps for each.",
      },
      {
        title: "Inbox helper",
        prompt: "@Gmail Find all emails from clients in the last 7 days that I haven't replied to, and draft a short reply for each.",
      },
      {
        title: "Exam preparation",
        prompt: "আমার Data Structure পরীক্ষা ১০ দিন পরে। Stack, Queue, Linked List আর Tree — প্রতিদিনের জন্য একটা study plan আর প্রতিটা টপিকের ৫টা করে প্রশ্ন দাও।",
      },
    ],
    tips: [
      "Turn on only the app connections you actually need, and review them in settings.",
      "For research, always open the cited sources — reports can still contain mistakes.",
      "Create a Gem for each subject you study so you don't repeat the same instructions.",
      "On Android, long-press the power button (or say “Hey Google”) to ask about what's on your screen.",
    ],
    limitations: [
      "Answers about your emails and files are only as good as what Gemini finds — check before acting on them.",
      "Some features (Workspace integration, larger limits) need a paid plan or a supported region.",
      "Review Google's activity settings if you don't want chats saved to your account.",
    ],
    related: ["chatgpt", "perplexity", "notebooklm"],
  },
  {
    slug: "microsoft-copilot",
    logo: "/ai-logos/microsoft-copilot.png",
    name: "Microsoft Copilot",
    maker: "Microsoft",
    category: "Chat assistants",
    tagline: "AI built into Windows, Edge, Word, Excel and PowerPoint.",
    overview:
      "Microsoft Copilot is an AI assistant available free on the web, in Windows and in the Edge browser. With a Microsoft 365 subscription it also works inside Word, Excel, PowerPoint and Outlook — drafting documents, analysing spreadsheets and building slides from your files.",
    url: "https://copilot.microsoft.com",
    icon: BrainCircuit,
    accent: "from-sky-500 to-cyan-600",
    bestFor: ["Office work (Word, Excel, PowerPoint)", "Summarising web pages in Edge", "Quick answers with sources", "Windows users"],
    pricing: "Free Copilot on web, Windows and mobile. Copilot inside Microsoft 365 apps needs an eligible Microsoft 365 plan.",
    platforms: ["Web", "Windows", "Edge browser sidebar", "Android & iOS", "Microsoft 365 apps"],
    gettingStarted: [
      { title: "Open Copilot", detail: "Visit copilot.microsoft.com, press the Copilot key / open the Copilot app on Windows, or click the Copilot icon in Edge." },
      { title: "Sign in", detail: "Sign in with a Microsoft account to keep your chat history and get higher limits." },
      { title: "Summarise a page in Edge", detail: "On any article, open the Copilot sidebar and ask “Summarise this page” or “What are the key points?”." },
      { title: "Use it in Office (if you have Microsoft 365)", detail: "Click the Copilot button in Word, Excel or PowerPoint and describe what you want to create or analyse." },
    ],
    features: [
      { title: "Copilot in Word", detail: "Draft a document from a prompt or from other files, rewrite paragraphs and summarise long documents." },
      { title: "Copilot in Excel", detail: "Ask questions about your data in plain language, create formulas, charts and highlight trends." },
      { title: "Copilot in PowerPoint", detail: "Turn a Word document or outline into a slide deck, then restyle or add slides by asking." },
      { title: "Edge sidebar", detail: "Chat about the web page or PDF you're viewing without copy-pasting." },
      { title: "Answers with sources", detail: "Web answers include links so you can verify them." },
    ],
    prompts: [
      {
        title: "Excel formula help",
        prompt:
          "In Excel, column A has student names and columns B–E have marks for 4 subjects. Give me formulas for the total, the average and a grade (A+ for 80+, A for 70–79, B for 60–69, else F).",
      },
      {
        title: "Slides from a document",
        prompt: "Create a 10-slide presentation from this document for a university class presentation. Keep one main idea per slide with speaker notes.",
      },
      {
        title: "Summarise this page (Edge)",
        prompt: "Summarise this article in 5 bullet points and tell me which claims I should double-check.",
      },
    ],
    tips: [
      "In Office, reference your files directly (“based on /Project-Report.docx”) for more accurate drafts.",
      "Ask Excel Copilot to explain any formula it creates so you learn, not just copy.",
      "Use the Edge sidebar to understand difficult articles and documentation while you read.",
    ],
    limitations: [
      "Copilot in Word/Excel/PowerPoint is not part of the free version.",
      "Always review generated slides and documents — layouts and facts may need fixing.",
      "Check your organisation's rules before using it with company files.",
    ],
    related: ["chatgpt", "gemini", "gamma"],
  },

  /* ------------------------------------------------------------------ */
  /*  Research & study                                                   */
  /* ------------------------------------------------------------------ */
  {
    slug: "perplexity",
    logo: "/ai-logos/perplexity.png",
    name: "Perplexity",
    maker: "Perplexity AI",
    category: "Research & study",
    tagline: "An AI search engine that answers with sources you can check.",
    overview:
      "Perplexity works like a search engine that writes the answer for you. It searches the web, reads the results and gives a summarised answer with numbered citations. It's ideal when you need up-to-date information and want to know exactly where it came from.",
    url: "https://www.perplexity.ai",
    icon: Telescope,
    accent: "from-teal-500 to-cyan-700",
    bestFor: ["Up-to-date research", "Answers with citations", "Comparing products and tools", "Finding documentation fast"],
    pricing: "Free plan available. Paid plan adds more advanced searches, model choice and file uploads.",
    platforms: ["Web", "Android", "iOS", "Desktop apps", "Browser extension"],
    gettingStarted: [
      { title: "Ask a question", detail: "Open perplexity.ai and type a full question, not just keywords — e.g. “What changed in Google Play's target API requirement this year?”." },
      { title: "Check the sources", detail: "Click the numbered citations to open the original pages and confirm the answer." },
      { title: "Ask follow-ups", detail: "Continue in the same thread — it keeps context, like “How do I update my Flutter app for that?”." },
      { title: "Use focus / search modes", detail: "Narrow the search to academic papers, discussions or specific sites when you need a particular kind of source." },
      { title: "Save research in Spaces", detail: "Group threads and files for one project or course in a Space." },
    ],
    features: [
      { title: "Cited answers", detail: "Every answer links to its sources, which makes it much easier to verify." },
      { title: "Pro / deep research searches", detail: "Runs many searches step by step for complex questions and writes a detailed report." },
      { title: "Site-specific search", detail: "Ask it to search only official docs, e.g. “site:docs.flutter.dev how to add a splash screen”." },
      { title: "Spaces", detail: "Shared research folders with your own instructions and files." },
    ],
    prompts: [
      { title: "Latest requirements", prompt: "What are the current Google Play requirements for publishing a new app (target API level, data safety form, testing for new personal accounts)? Use official Google sources." },
      { title: "Compare tools", prompt: "Compare Firebase, Supabase and Appwrite for a Flutter app with authentication and a real-time chat. Give a table with pricing model, ease of use and limits." },
      { title: "বাংলায় গবেষণা", prompt: "বাংলাদেশ থেকে freelancing এর জন্য কোন payment method গুলো এখন সবচেয়ে ভালো কাজ করে? সূত্রসহ উত্তর দাও।" },
    ],
    tips: [
      "Write complete questions with context — “for a beginner”, “in Bangladesh”, “this year”.",
      "Prefer official sources: add “use official documentation” to your question.",
      "If two sources disagree, ask Perplexity to explain the difference.",
    ],
    limitations: [
      "Citations don't guarantee correctness — the summary can misread a source, so open important ones.",
      "Answers are only as current and reliable as the pages it finds.",
    ],
    related: ["gemini", "notebooklm", "chatgpt"],
  },
  {
    slug: "notebooklm",
    logo: "/ai-logos/notebooklm.png",
    name: "NotebookLM",
    maker: "Google",
    category: "Research & study",
    tagline: "Your personal study assistant that only uses the sources you give it.",
    overview:
      "NotebookLM lets you upload your own sources — PDFs, Google Docs, slides, websites and YouTube videos — and then answers questions only from them, with citations. It can turn your materials into study guides, FAQs, mind maps, flashcards, quizzes and even a podcast-style audio discussion.",
    url: "https://notebooklm.google.com",
    icon: NotebookPen,
    accent: "from-violet-500 to-purple-700",
    bestFor: ["Exam preparation from your own notes", "Understanding long course material", "Audio summaries to listen to", "Research with many PDFs"],
    pricing: "Free with a Google account. Paid Google AI plans raise the limits on notebooks, sources and audio.",
    platforms: ["Web", "Android", "iOS"],
    gettingStarted: [
      { title: "Create a notebook", detail: "Go to notebooklm.google.com, sign in and click “New notebook” — one notebook per subject or project." },
      { title: "Add sources", detail: "Upload PDFs, paste text, add Google Docs/Slides, website links or YouTube links (lecture videos work great)." },
      { title: "Ask questions", detail: "Use the chat to ask about your material. Click the citation numbers to jump to the exact passage." },
      { title: "Generate study material", detail: "From the Studio panel, create a study guide, briefing doc, FAQ, mind map, flashcards or a quiz." },
      { title: "Listen to an Audio Overview", detail: "Generate a podcast-style conversation about your sources — perfect for revision on the bus." },
    ],
    features: [
      { title: "Grounded answers", detail: "Answers come from your sources with clickable citations, so it's much less likely to invent facts." },
      { title: "Audio Overviews", detail: "Two AI hosts discuss your material in a natural conversation you can download and listen to." },
      { title: "Study guides & quizzes", detail: "Automatically creates key-term lists, FAQs, flashcards and practice quizzes from your sources." },
      { title: "Mind maps", detail: "Visual map of the topics in your sources — click a node to ask about it." },
      { title: "Multiple sources at once", detail: "Ask questions across all your lecture slides, books and notes together." },
    ],
    prompts: [
      { title: "Exam revision", prompt: "Based on all my sources, list the 10 topics most likely to come in the exam, and for each give a short explanation and one practice question." },
      { title: "Explain simply", prompt: "Explain the concept of 'Big O notation' from chapter 3 as if I'm a first-year student, using an everyday example." },
      { title: "বাংলায় নোট", prompt: "আমার আপলোড করা lecture slides থেকে প্রতিটা অধ্যায়ের মূল কথাগুলো বাংলায় সংক্ষেপে লিখে দাও।" },
    ],
    tips: [
      "Add your teacher's slides and the official textbook — the better the sources, the better the answers.",
      "Customise the Audio Overview (e.g. “focus on chapter 4, for beginners”) before generating.",
      "Use flashcards and quizzes daily instead of just reading summaries — active recall works.",
    ],
    limitations: [
      "It only knows what you upload — add the right sources first.",
      "Only upload material you're allowed to share and avoid sensitive personal documents.",
    ],
    related: ["claude", "perplexity", "gemini"],
  },

  /* ------------------------------------------------------------------ */
  /*  Coding                                                             */
  /* ------------------------------------------------------------------ */
  {
    slug: "github-copilot",
    logo: "/ai-logos/github-copilot.svg",
    name: "GitHub Copilot",
    maker: "GitHub (Microsoft)",
    category: "Coding",
    tagline: "AI pair programmer inside VS Code, Android Studio and other editors.",
    overview:
      "GitHub Copilot suggests code as you type, answers questions about your project in a chat panel, and in agent mode can make multi-file changes for you. It works in VS Code, JetBrains IDEs (including Android Studio), Visual Studio and on github.com.",
    url: "https://github.com/features/copilot",
    icon: Code2,
    accent: "from-slate-600 to-slate-900",
    bestFor: ["Code completion while typing", "Explaining unfamiliar code", "Writing tests and boilerplate", "Students (free with GitHub Education)"],
    pricing: "Free tier with monthly limits; paid plans for more usage. Verified students and teachers can get it free through GitHub Education.",
    platforms: ["VS Code", "JetBrains IDEs / Android Studio", "Visual Studio", "Xcode", "github.com", "GitHub Mobile"],
    gettingStarted: [
      { title: "Create a GitHub account", detail: "Sign up at github.com. Students: apply for the GitHub Student Developer Pack with your institution email or student ID." },
      { title: "Install the extension", detail: "In VS Code, open Extensions, search “GitHub Copilot” and install it (Copilot Chat comes with it). In Android Studio, install the GitHub Copilot plugin." },
      { title: "Sign in", detail: "Click the Copilot icon and sign in with your GitHub account to activate it." },
      { title: "Accept suggestions", detail: "Start typing or write a comment like “// fetch users from API and parse JSON”. Press Tab to accept the grey suggestion." },
      { title: "Open Copilot Chat", detail: "Ask questions like “Explain this file” or “Why is this widget rebuilding?”. Select code first to ask about just that part." },
      { title: "Try agent mode", detail: "Describe a bigger task (“add a dark mode toggle and save the choice”) and review each change it proposes before accepting." },
    ],
    features: [
      { title: "Inline suggestions", detail: "Completes lines and whole functions based on your code and comments." },
      { title: "Copilot Chat", detail: "Explains code, suggests fixes, generates tests and answers questions about your workspace." },
      { title: "Agent mode", detail: "Plans and edits across multiple files, runs commands and iterates until the task is done — with your approval." },
      { title: "Slash commands", detail: "/explain, /fix, /tests and /doc for common tasks on selected code." },
      { title: "Code review on GitHub", detail: "Get AI review comments on pull requests." },
    ],
    prompts: [
      { title: "Explain code", prompt: "/explain What does this Bloc do, step by step? What happens when the user taps the login button?" },
      { title: "Fix an error", prompt: "/fix This throws 'setState() called after dispose()'. Fix it properly and explain the cause." },
      { title: "Write tests", prompt: "/tests Write unit tests for this validator function, including edge cases like empty strings and invalid emails." },
      { title: "Agent task", prompt: "Add pull-to-refresh to the products list screen. Keep the existing state management (Provider) and don't change the API layer." },
    ],
    tips: [
      "Write a clear comment describing what you want before the function — suggestions get much better.",
      "Keep related files open; Copilot uses open tabs as context.",
      "Always read suggested code before accepting — you're responsible for what you ship.",
      "Ask Chat to explain anything you don't understand instead of blindly accepting it.",
    ],
    limitations: [
      "Suggestions can contain bugs, outdated APIs or security issues — test and review them.",
      "If you rely on it for everything, you'll learn less: try writing it yourself first when studying.",
      "Never commit API keys or secrets, even if a suggestion includes placeholders for them.",
    ],
    related: ["cursor", "claude", "chatgpt"],
  },
  {
    slug: "cursor",
    logo: "/ai-logos/cursor.png",
    name: "Cursor",
    maker: "Anysphere",
    category: "Coding",
    tagline: "An AI-first code editor that understands your whole project.",
    overview:
      "Cursor is a code editor built on VS Code with AI everywhere: smart multi-line Tab completion, a chat that can see your entire codebase, and an Agent that makes multi-file changes. Since it's based on VS Code, your extensions, themes and shortcuts carry over.",
    url: "https://cursor.com",
    icon: MousePointer2,
    accent: "from-zinc-700 to-black",
    bestFor: ["Working on whole projects", "Large refactors", "Building apps from a description", "VS Code users who want deeper AI"],
    pricing: "Free Hobby plan with limited AI usage. Paid plans add much more usage and premium models.",
    platforms: ["Windows", "macOS", "Linux"],
    gettingStarted: [
      { title: "Download & install", detail: "Get Cursor from cursor.com. On first launch you can import your VS Code extensions and settings." },
      { title: "Open your project", detail: "File → Open Folder and choose your Flutter or Next.js project. Cursor indexes it so the AI understands your code." },
      { title: "Use Tab completion", detail: "Start editing — Cursor predicts your next edit, even several lines away. Press Tab to accept." },
      { title: "Inline edit (Ctrl/Cmd + K)", detail: "Select code, press Ctrl+K and describe the change, e.g. “convert this to use async/await”." },
      { title: "Chat & Agent (Ctrl/Cmd + L / I)", detail: "Open the AI panel, use @ to reference files or docs, and let Agent make changes. Review the diff before accepting." },
      { title: "Add project rules", detail: "Create rules (e.g. “use Riverpod, follow our folder structure”) so every AI answer follows your conventions." },
    ],
    features: [
      { title: "Codebase-aware chat", detail: "Ask “where is the login logic?” or “how does routing work here?” and it searches your project to answer." },
      { title: "Agent", detail: "Implements features across many files, runs terminal commands and fixes errors it finds." },
      { title: "@ mentions", detail: "Point the AI to exact files, folders, docs or web results for precise answers." },
      { title: "Rules", detail: "Project-level instructions that keep generated code consistent with your style." },
    ],
    prompts: [
      { title: "Understand a new project", prompt: "Give me a tour of this codebase: folder structure, main entry point, state management, and how data flows from the API to the UI." },
      { title: "Implement a feature", prompt: "Add a favourites feature: heart icon on each product card, save favourites locally with shared_preferences, and a Favourites screen. Follow the existing patterns in @lib/features." },
      { title: "Refactor", prompt: "Refactor @lib/screens/home_screen.dart into smaller widgets. Don't change behaviour. Explain what you changed." },
    ],
    tips: [
      "Commit your work with Git before big Agent changes so you can roll back easily.",
      "Give small, specific tasks — they're more reliable than “build the whole app”.",
      "Read every diff; reject changes you don't understand and ask why it made them.",
    ],
    limitations: [
      "AI edits can introduce subtle bugs across files — run your app and tests after changes.",
      "Heavy use on the free plan runs out quickly.",
      "Check your client's or company's rules before opening private code in any AI tool.",
    ],
    related: ["github-copilot", "claude", "chatgpt"],
  },

  /* ------------------------------------------------------------------ */
  /*  Design & media                                                     */
  /* ------------------------------------------------------------------ */
  {
    slug: "midjourney",
    logo: "/ai-logos/midjourney.png",
    name: "Midjourney",
    maker: "Midjourney, Inc.",
    category: "Design & media",
    tagline: "High-quality, artistic image generation from text prompts.",
    overview:
      "Midjourney creates striking images from text descriptions — illustrations, concept art, product shots and backgrounds. It's known for its artistic, polished style. You use it on the Midjourney website (or through Discord), describe what you want, and refine the best result.",
    url: "https://www.midjourney.com",
    icon: ImagePlus,
    accent: "from-fuchsia-500 to-pink-600",
    bestFor: ["Artistic illustrations", "Thumbnails & poster backgrounds", "Concept art & mood boards", "Product mock-up visuals"],
    pricing: "Paid subscription required (no permanent free plan).",
    platforms: ["Web (midjourney.com)", "Discord"],
    gettingStarted: [
      { title: "Sign up & subscribe", detail: "Go to midjourney.com, sign in and choose a plan." },
      { title: "Write a prompt", detail: "In the Create page, describe subject + style + lighting + mood, e.g. “a young Bangladeshi developer coding at night, cozy room, cinematic lighting, illustration”." },
      { title: "Pick and refine", detail: "You get several images. Upscale the best one, or create variations (subtle/strong) to explore." },
      { title: "Set the aspect ratio", detail: "Add --ar 16:9 for YouTube thumbnails, --ar 9:16 for reels, --ar 1:1 for posts." },
      { title: "Use references", detail: "Add an image as a style or character reference to keep a consistent look across images." },
    ],
    features: [
      { title: "Parameters", detail: "--ar for shape, --stylize for how artistic, --no to exclude things (e.g. --no text)." },
      { title: "Variations & upscale", detail: "Explore versions of a result and enlarge the final image." },
      { title: "Editor", detail: "Extend the canvas, repaint parts of an image or change the background." },
      { title: "Style & character references", detail: "Keep the same style or character across a series." },
    ],
    prompts: [
      { title: "YouTube thumbnail background", prompt: "flat illustration of a smartphone showing a money graph going up, coins and app icons floating, purple and blue gradient background, clean, bold --ar 16:9 --no text" },
      { title: "App onboarding art", prompt: "friendly 3D illustration of a student learning on a laptop with floating code symbols, soft pastel colors, white background --ar 4:5" },
      { title: "Social media post", prompt: "minimal poster of a lightbulb made of circuit lines, dark navy background, neon cyan glow, modern tech style --ar 1:1" },
    ],
    tips: [
      "Describe what you want to see, not instructions (“a red car on a rainy street”, not “please draw…”).",
      "Add text to images later in Canva — AI-generated text is often messy.",
      "Save prompts that work well so you can reuse your style.",
    ],
    limitations: [
      "Paid only, and images may be public on your profile depending on your plan.",
      "Hands, text and exact logos can come out wrong.",
      "Check licensing terms before commercial use, and don't copy real people's likeness or brands.",
    ],
    related: ["canva-ai", "chatgpt", "gamma"],
  },
  {
    slug: "canva-ai",
    logo: "/ai-logos/canva-ai.png",
    name: "Canva AI (Magic Studio)",
    maker: "Canva",
    category: "Design & media",
    tagline: "AI design tools inside Canva — designs, images and text in a few clicks.",
    overview:
      "Canva's AI tools (Magic Studio) help non-designers create professional graphics quickly: generate a design from a description, write and rewrite text, create images, remove backgrounds and resize a design for every social platform at once.",
    url: "https://www.canva.com",
    icon: Palette,
    accent: "from-cyan-500 to-violet-600",
    bestFor: ["Social media posts & thumbnails", "Posters, flyers & CVs", "Quick image edits", "Presentations"],
    pricing: "Free plan with some AI features. Canva Pro unlocks more AI uses and tools like background remover and Magic Resize. Free Canva for Education is available for eligible teachers and students.",
    platforms: ["Web", "Android", "iOS", "Windows & macOS apps"],
    gettingStarted: [
      { title: "Create an account", detail: "Sign up at canva.com with Google or email." },
      { title: "Generate a design", detail: "Use Magic Design: type what you need (“Instagram post announcing a Flutter workshop, modern purple style”) and pick a template it suggests." },
      { title: "Write with AI", detail: "Select a text box and use Magic Write to draft, shorten or change the tone of the text." },
      { title: "Edit images", detail: "Click an image → Edit to remove the background, erase objects (Magic Eraser) or replace parts (Magic Edit)." },
      { title: "Resize for every platform", detail: "Use Resize to turn one design into a YouTube thumbnail, Facebook post and story in one go." },
    ],
    features: [
      { title: "Magic Design", detail: "Turns a description or your own image into ready-made design options." },
      { title: "Magic Write", detail: "AI copywriting inside your designs and docs." },
      { title: "Text to image", detail: "Generate images and graphics to use in your design." },
      { title: "Background remover & Magic Eraser", detail: "Clean up product photos and profile pictures in seconds." },
      { title: "Magic Resize & translate", detail: "Adapt a design to new sizes and languages automatically." },
    ],
    prompts: [
      { title: "Magic Design", prompt: "YouTube thumbnail for a Bangla tutorial 'Flutter App থেকে টাকা আয়', bold text, phone mockup, purple and yellow, energetic" },
      { title: "Magic Write", prompt: "Write a 3-line Facebook caption in Bangla inviting students to a free online Flutter class this Friday, friendly tone with 2 emojis." },
      { title: "Text to image", prompt: "Flat illustration of a laptop with a rocket launching from the screen, purple gradient background" },
    ],
    tips: [
      "Set up a Brand Kit (colors, fonts, logo) so every AI design matches your channel or business.",
      "Use AI for the first draft, then adjust spacing and text size yourself for a professional look.",
      "Keep text large and short on thumbnails — they're viewed on small phone screens.",
    ],
    limitations: [
      "Many AI features have monthly limits, especially on the free plan.",
      "Generated designs can look generic — customise them to stand out.",
      "Check licences for images and elements you use commercially.",
    ],
    related: ["midjourney", "gamma", "chatgpt"],
  },
  {
    slug: "gamma",
    logo: "/ai-logos/gamma.jpg",
    name: "Gamma",
    maker: "Gamma",
    category: "Design & media",
    tagline: "Professional presentations, documents and web pages from one prompt.",
    overview:
      "Gamma creates complete, nicely designed presentations from a short description, an outline or a pasted document. You can edit every card, change the theme in one click, and export to PowerPoint or PDF — great for class presentations, pitches and reports.",
    url: "https://gamma.app",
    icon: Presentation,
    accent: "from-indigo-500 to-fuchsia-600",
    bestFor: ["Class & office presentations", "Pitch decks", "Turning notes into slides", "Simple one-page websites"],
    pricing: "Free plan with starter AI credits. Paid plans add more AI usage, remove branding and unlock advanced exports.",
    platforms: ["Web"],
    gettingStarted: [
      { title: "Sign up", detail: "Go to gamma.app and create an account." },
      { title: "Choose what to create", detail: "Click Create new → Generate, and pick Presentation, Document or Webpage." },
      { title: "Describe your topic", detail: "Type a prompt (“Presentation on the impact of AI on education in Bangladesh, 10 slides, for university students”) or paste your notes." },
      { title: "Edit the outline", detail: "Gamma shows an outline first — reorder, add or remove points before it designs the slides." },
      { title: "Pick a theme and generate", detail: "Choose a theme, generate, then click any card to edit text, images or layout. Use AI edit to “make this slide simpler” or “add a chart”." },
      { title: "Present or export", detail: "Present directly from Gamma, share a link, or export to PPTX / PDF." },
    ],
    features: [
      { title: "One-prompt decks", detail: "Full presentations with layouts, images and structure in about a minute." },
      { title: "Paste-in mode", detail: "Turn an existing document, article or notes into slides while keeping your content." },
      { title: "AI editing", detail: "Rewrite, shorten, translate or redesign individual cards with instructions." },
      { title: "Themes", detail: "Change the whole look in one click; add your own fonts and colors." },
      { title: "Export & share", detail: "PowerPoint, PDF or a shareable web link with view analytics." },
    ],
    prompts: [
      { title: "University presentation", prompt: "Create a 10-slide presentation on 'Cloud Computing Basics' for 2nd-year CSE students: definition, service models (IaaS, PaaS, SaaS), real examples, pros and cons, and a summary slide. Simple language, one idea per slide." },
      { title: "Pitch deck", prompt: "Pitch deck for a Bangladeshi mobile app that connects home tutors with students: problem, solution, how it works, market size, business model (commission + subscription), team, and ask." },
      { title: "বাংলা প্রেজেন্টেশন", prompt: "ডিজিটাল মার্কেটিং এর মৌলিক ধারণা নিয়ে ৮ স্লাইডের একটা প্রেজেন্টেশন বানাও — SEO, সোশ্যাল মিডিয়া, ইমেইল মার্কেটিং আর কিভাবে শুরু করবো।" },
    ],
    tips: [
      "Spend time on the outline — good structure matters more than the design.",
      "Replace AI images with real screenshots or photos where accuracy matters.",
      "Keep slides short and say the details yourself; Gamma tends to add a lot of text.",
    ],
    limitations: [
      "Free credits run out quickly if you regenerate many times.",
      "Facts and statistics in generated slides must be checked.",
      "Exported PPTX files may need small layout fixes in PowerPoint.",
    ],
    related: ["canva-ai", "microsoft-copilot", "chatgpt"],
  },

  /* ------------------------------------------------------------------ */
  /*  Automation                                                         */
  /* ------------------------------------------------------------------ */
  {
    slug: "n8n",
    logo: "/ai-logos/n8n.png",
    name: "n8n",
    maker: "n8n GmbH",
    category: "Automation",
    tagline: "Visual workflow automation with built-in AI agents.",
    overview:
      "n8n lets you connect apps and services into automated workflows by dragging nodes on a canvas — for example “when a form is submitted, ask AI to classify it, save it to Google Sheets and send a WhatsApp/Telegram message”. It supports AI agent nodes that can use tools, and you can use the cloud version or host it yourself.",
    url: "https://n8n.io",
    icon: Workflow,
    accent: "from-rose-500 to-orange-500",
    bestFor: ["Automating repetitive business tasks", "AI chatbots and agents", "Connecting APIs without much code", "Freelance automation services"],
    pricing: "Paid cloud plans with a free trial; the self-hosted Community Edition is free to run on your own server.",
    platforms: ["Web (n8n Cloud)", "Self-hosted (Docker, VPS)", "Desktop via npm"],
    gettingStarted: [
      { title: "Choose cloud or self-hosted", detail: "Start a free trial on n8n.io, or run it locally with `npx n8n` / Docker to learn for free." },
      { title: "Create a workflow", detail: "Click “Create workflow”. Every workflow starts with a trigger: a schedule, a webhook, a form, a new email or a chat message." },
      { title: "Add nodes", detail: "Press + to add actions — Google Sheets, Gmail, Telegram, HTTP Request, OpenAI/Anthropic and hundreds more." },
      { title: "Connect credentials", detail: "Add your account or API key for each service in the node's credential settings (stored encrypted in n8n)." },
      { title: "Test step by step", detail: "Click “Test step” on each node to see its input and output data before running the whole flow." },
      { title: "Activate", detail: "Turn the workflow on so it runs automatically, and check the Executions tab for errors." },
    ],
    features: [
      { title: "400+ integrations", detail: "Google, Microsoft, Slack, Telegram, WhatsApp Business, databases, Stripe and any REST API via HTTP Request." },
      { title: "AI Agent node", detail: "Build agents that chat, remember context and call tools (search, database, your own APIs)." },
      { title: "Code when you need it", detail: "Write JavaScript or Python in a Code node for custom logic." },
      { title: "Templates", detail: "Start from community templates for common automations and AI agents." },
      { title: "Self-hosting", detail: "Keep data on your own server and avoid per-task pricing." },
    ],
    prompts: [
      { title: "Plan a workflow with an AI chat", prompt: "I want an n8n workflow: when someone fills my Google Form, use AI to classify the request (support, sales, other), save it to Google Sheets and send me a Telegram message for sales leads. List the nodes in order and what to set in each." },
      { title: "Write a Code node", prompt: "Write JavaScript for an n8n Code node that takes items with 'name' and 'phone', removes duplicates by phone number and formats phones to start with +880." },
      { title: "বাংলায় আইডিয়া", prompt: "একটা ছোট অনলাইন দোকানের জন্য n8n দিয়ে কোন ৫টা কাজ automate করা যায়? প্রতিটার জন্য trigger আর node গুলো লিখে দাও।" },
    ],
    tips: [
      "Start with a template, then change one node at a time.",
      "Pin test data on the trigger node so you don't have to resubmit the form every time.",
      "Add an error workflow that notifies you when something fails.",
      "Selling automation services to local businesses is a solid freelancing niche.",
    ],
    limitations: [
      "Self-hosting means you're responsible for updates, backups and security.",
      "AI nodes cost money per use from the AI provider — set limits.",
      "Protect webhook URLs and never share credential screenshots.",
    ],
    related: ["chatgpt", "claude", "cursor"],
  },
];

/** Search entries for the AI tools guide (same shape as docs). */
export function buildAiToolsSearchIndex(): SearchDoc[] {
  return aiTools.map((tool) => ({
    title: `How to use ${tool.name}`,
    description: tool.tagline,
    categorySlug: "ai-tools",
    categoryName: "AI Tools",
    url: `/study-ai/tools/${tool.slug}`,
    tags: [tool.name, tool.maker, tool.category, "AI tool"],
    difficulty: "Beginner" as const,
    readingTime: 6,
    headings: [...tool.gettingStarted.map((step) => step.title), ...tool.features.map((feature) => feature.title)],
    excerpt: tool.overview.slice(0, 320),
  }));
}

const toolMap = new Map(aiTools.map((tool) => [tool.slug, tool]));

export function getAiTool(slug: string): AiTool | undefined {
  return toolMap.get(slug);
}

export function getRelatedAiTools(tool: AiTool): AiTool[] {
  return tool.related.map((slug) => toolMap.get(slug)).filter((entry): entry is AiTool => Boolean(entry));
}

/** Universal prompting framework shown on the tools index page. */
export const PROMPT_FRAMEWORK = [
  { letter: "R", title: "Role", detail: "Tell the AI who to be.", example: "You are a patient Flutter teacher…" },
  { letter: "T", title: "Task", detail: "Say exactly what you want.", example: "…explain how ListView.builder works…" },
  { letter: "C", title: "Context", detail: "Give your level, goal and details.", example: "…I'm a beginner who knows basic Dart…" },
  { letter: "F", title: "Format", detail: "Describe the shape of the answer.", example: "…use 5 bullet points and one code example." },
] as const;
