// Every piece of copy on the site lives here. Sources: Raj's resume (public/resume.pdf), the
// live project sites, and the hiring-automation screenshot and notes Raj provided.

export const person = {
  name: "Raj Gupta",
  firstName: "Raj",
  role: "Full-stack developer",
  city: "Mumbai, India",
  intro: "I'm a full-stack developer from Mumbai, building websites, CRMs and automation that ships.",
  email: "rajg17639@gmail.com",
  phone: { label: "+91 91585 09874", href: "tel:+919158509874" },
  resume: "/resume.pdf",
  now: {
    role: "Software Developer Intern",
    org: "ZootechX",
    href: "https://www.zootechx.com",
  },
  portrait: "/img/raj-portrait-v2.webp",
  // Add your GitHub username here to switch on the /github page and every link to it.
  github: "",
};

export const socials = [
  ...(person.github ? [{ label: "GitHub", href: `https://github.com/${person.github}` }] : []),
  { label: "LinkedIn", href: "https://www.linkedin.com/in/raj-gupta-a85886342" },
  { label: "Email", href: `mailto:${person.email}` },
];

// Section links on the homepage, plus the GitHub page once a username is set.
export const nav = [
  { label: "Works", href: "/#works" },
  { label: "Automation", href: "/#automation" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  ...(person.github ? [{ label: "GitHub", href: "/github" }] : []),
  { label: "Contact", href: "/#contact" },
];

export type Project = {
  name: string;
  kind: "Website" | "CRM" | "Software" | "Automation";
  blurb: string;
  href: string;
  linkLabel: string;
  // Shown in the tile's browser bar instead of the address, for work with no public link.
  bar?: string;
  // A screenshot of the project on its own brand colour; tall tiles use the phone shot.
  // `scene` marks art that already shows its own device and fills the tile edge to edge.
  // `clip` is a short recording that plays in place of the screenshot while it is in view.
  art: { src: string; bg: string; phone?: string; clip?: string; scene?: boolean };
};

export const projects: Project[] = [
  {
    name: "Aeva Chemicals",
    kind: "Website",
    blurb:
      "A website for a Mumbai specialty-chemicals maker: products for six industries, a scroll-told look inside the soaping bath, and trial-sample enquiries.",
    href: "https://www.aevachemicals.com/",
    linkLabel: "View site",
    art: { src: "/img/aeva-beaker.webp", bg: "#9cc3b0", clip: "/video/aeva-beaker.mp4" },
  },
  {
    name: "D J Impex",
    kind: "Website",
    blurb:
      "A website for Nabeen®, the men's luxury fabric brand by D J Impex & Co.: the fabric collections, the brand story, a journal and direct enquiries.",
    href: "https://www.djimpex.in/",
    linkLabel: "View site",
    art: { src: "/img/djimpex-laptop.webp", bg: "#0c0c0d", clip: "/video/djimpex-laptop.mp4", scene: true },
  },
  {
    name: "Sohnpatra",
    kind: "Website",
    blurb:
      "An online store for Medjool dates finished in 24-karat edible gold: gift boxes, a scroll-to-harvest opening scene, and a cart that checks out on WhatsApp.",
    href: "https://www.sohnpatra.com/",
    linkLabel: "View site",
    art: { src: "/img/sohnpatra.webp", bg: "#d3a59a", clip: "/video/sohnpatra.mp4" },
  },
  {
    name: "Hiring automation",
    kind: "Automation",
    blurb:
      "WhatsApp automation and an AI voice agent that take over the repetitive work of an HR hiring process, run from one dashboard.",
    href: "#automation",
    linkLabel: "How I built it",
    bar: "Private project",
    art: { src: "/img/proj-hr.webp", bg: "#7f9fd0" },
  },
  {
    name: "ZootechX CRM",
    kind: "CRM",
    blurb:
      "Leads to invoices in one place: pipeline, operations, marketing and project delivery, with automated GST billing.",
    href: "https://zootechx-swart.vercel.app/login",
    linkLabel: "View CRM",
    art: { src: "/img/proj-zootechx-crm.webp", bg: "#2b5f86" },
  },
  {
    name: "Jewelrex AI Studio",
    kind: "Software",
    blurb:
      "Upload a jewellery photo and take it to the showroom: clean white backgrounds, model and mannequin shots, design blending, inventory match and a shareable catalogue.",
    href: "https://plugin-nine-liard.vercel.app/",
    linkLabel: "Open the app",
    art: { src: "/img/proj-jewelrex.webp", bg: "#d9b65f", phone: "/img/jewelrex-phone-aligned.webp" },
  },
  {
    name: "Reflex Realty CRM",
    kind: "CRM",
    blurb:
      "An AI-first sales CRM for a real-estate team: a drag-and-drop Kanban pipeline, lead notes and enquiry management.",
    href: "https://realestatecrm-chi.vercel.app/",
    linkLabel: "View CRM",
    art: { src: "/img/proj-reflex-realty.webp", bg: "#c9a46a" },
  },
];

export const worksIntro =
  "Client websites, CRMs, AI software and a hiring automation: a handful of projects I've built and shipped.";

// The hiring automation case study. The project is private, so it has no link anywhere.
export const automation = {
  eyebrow: "Case study · Private project",
  title: "Hiring on autopilot",
  lead: "I combined WhatsApp automation with an AI voice agent to automate an HR team's hiring process, from the first job brief to onboarding.",
  shot: "/img/proj-hr-full.webp",
  shotAlt: "The hiring dashboard: a screening summary, a new-job prompt and open jobs with their applicant counts",
  parts: [
    {
      title: "WhatsApp automation",
      text: "Candidate messages go out and come back on WhatsApp automatically, so nobody in HR has to type the same message to every applicant.",
    },
    {
      title: "AI voice agent",
      text: "A calling bot phones candidates and holds the conversation, taking the repetitive calls off the recruiter's day.",
    },
    {
      title: "One dashboard",
      text: "Jobs, screening, interviews and onboarding sit in a single workspace, with anything that needs a person flagged for attention.",
    },
  ],
  steps: [
    {
      title: "Describe the job",
      tag: "AI",
      points: ["HR types or speaks the role. AI sorts the skills into must-have and good-to-have, and the job opens."],
    },
    {
      title: "Screen the applicants",
      tag: "AI",
      points: ["Applicants collect under each open job and are analysed. The overview shows how many are screened, pending or in need of attention."],
    },
    {
      title: "Message on WhatsApp",
      tag: "WhatsApp automation",
      points: ["The automation handles the candidate messages, on the app people already check."],
    },
    {
      title: "Call with the voice agent",
      tag: "Voice agent",
      points: ["The calling bot speaks to candidates over the phone, without a recruiter dialling each number."],
    },
    {
      title: "Interview and onboard",
      tag: "Dashboard",
      points: ["Candidates move on to interviews and then onboarding in the same dashboard, so HR spends its time on people instead of follow-ups."],
    },
  ],
};

// Work from the resume with no public page to link to.
export const beyond = {
  lead: "The websites are the visible part. Under them: machine-learning models, computer vision and content pipelines.",
  groups: [
    {
      title: "Machine learning & vision",
      items: [
        { name: "Phishing Email Detector", text: "Flags phishing emails with NLP: TF-IDF features and a Random Forest model reaching 92.6% accuracy, deployed as a real-time web app.", stack: ["Python", "Scikit-learn", "NLP"] },
        { name: "Human Activity Recognition", text: "Classifies six human activities from the UCI HAR dataset, with 95.22% accuracy on the official test set.", stack: ["Python", "Scikit-learn", "SVM"] },
        { name: "Hand Gesture Vocalizer", text: "Recognises hand gestures in real time and turns them into audio output, for assistive communication.", stack: ["Python", "Computer vision"] },
      ],
    },
    {
      title: "Automation & SEO",
      items: [
        { name: "SEO Content Pipeline", text: "Turns a client brief of keywords, target URLs, word count and anchor text into formatted, publish-ready documents.", stack: ["Python", "Node.js"] },
        { name: "Word & PDF delivery", text: "Generates and delivers client documents automatically, cutting per-project turnaround from hours to minutes.", stack: ["docx", "ReportLab"] },
        { name: "Search Console audit", text: "Uncovered a keyword-injection spam compromise on a live agency page and reported the affected URLs for remediation.", stack: ["Google Search Console", "Technical SEO"] },
      ],
    },
  ],
};

export const about = {
  craft:
    "Websites, CRMs, AI software and automation: full-stack work that replaces manual effort with code.",
  experienceTeaser:
    "Software developer intern at ZootechX. Before that, web development and SEO at Bloom Agency and MERN stack at Testriq.",
  beyond:
    "Beyond the web: machine learning, computer vision and SEO, from phishing detection to gesture recognition.",
  statement:
    "I'm an Information Technology undergraduate who builds automation that ships. I combine full-stack development on the MERN stack with hands-on SEO and Python and Node.js content pipelines, plus a working foundation in machine learning.",
  offline:
    "During an agency internship I delivered 100+ client content projects by replacing manual production with code. Now I build software at ZootechX while finishing my B.Tech.",
};

export type Entry = {
  role: string;
  org: string;
  when: string;
  start?: string; // YYYY or YYYY-MM, for the year markers; left out where the resume gives no date
  current?: boolean;
  points: string[];
};

// Oldest first.
export const experience: Entry[] = [
  {
    role: "MERN Stack Intern",
    org: "Testriq",
    when: "Remote",
    points: [
      "Developed and maintained full-stack web applications with MongoDB, Express.js, React and Node.js.",
      "Built RESTful APIs to support dynamic front-end features and improve application performance.",
      "Debugged issues with the team in an agile environment, using Git and standard development practices.",
    ],
  },
  {
    role: "Web Developer & SEO Intern",
    org: "Bloom Agency · Remote",
    when: "May 2026 – Aug 2026",
    start: "2026-05",
    points: [
      "Built a Python and Node.js pipeline that automates client blog production end to end, to exact word counts, link counts and anchor text.",
      "Delivered 100+ SEO content projects across beauty, education, interior design, e-commerce and gaming, in batches of up to 51 posts.",
      "Automated Word and PDF generation, cutting per-project turnaround from hours to minutes.",
      "Ran on-page SEO audits, and a Search Console audit that uncovered a spam compromise on a live page.",
    ],
  },
  {
    role: "Software Developer Intern",
    org: "ZootechX",
    when: "Present",
    current: true,
    points: ["Working as a software developer intern while completing my B.Tech in Information Technology."],
  },
];

export const education: Entry[] = [
  {
    role: "B.Tech, Information Technology",
    org: "St. John College of Engineering and Management · Mumbai University",
    when: "2023 – 2027",
    start: "2023",
    current: true,
    points: ["Studying Information Technology alongside internships in full-stack development, SEO and automation."],
  },
];

export const stack = [
  { title: "Languages", items: ["Python", "JavaScript", "C++", "Java"] },
  { title: "Web & mobile", items: ["React", "Next.js", "Node.js", "Express.js", "MongoDB", "Flutter", "REST APIs"] },
  {
    title: "Data science & ML",
    items: ["Scikit-learn", "NumPy", "Pandas", "TF-IDF", "NLP", "EDA", "Feature engineering"],
  },
  {
    title: "Tools & SEO",
    items: ["Git", "GitHub", "Linux", "Postman", "AWS", "Google Search Console", "Technical SEO", "Web scraping"],
  },
];

export const contact = {
  lead: "Have a website, CRM or a manual process you'd like automated? I'd love to hear about it.",
  // What the letter is about. `value` is the subject line Raj receives; `stamp` and `tint` dress
  // the envelope's stamp in the matching Works tile colour. The last one is the default stamp.
  topics: [
    { value: "A website", label: "a website", stamp: "Website", tint: "#9cc3b0" },
    { value: "An app", label: "an app", stamp: "App", tint: "#d9b65f" },
    { value: "A CRM", label: "a CRM", stamp: "CRM", tint: "#7f9fd0" },
    { value: "An automation", label: "an automation", stamp: "Automation", tint: "#d3a59a" },
    { value: "Just saying hello", label: "just saying hello", stamp: "Hello", tint: "#dcd8ca" },
  ],
};

export const credits = [
  { label: "Music: I Really Want to Stay at Your House, Rosa Walton", href: "https://www.youtube.com/results?search_query=rosa+walton+i+really+want+to+stay+at+your+house" },
  { label: "Workstation and 3D photography: Unsplash", href: "https://unsplash.com" },
];
