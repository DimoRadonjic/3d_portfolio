import {
  // mobile,
  // backend,
  // creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  mongodb,
  git,
  profitappLogo,
  threejs,
  sass,
  customShirtSite,
  nolariSite,
  ayoriSite,
  imageGallery,
  kotorCableCar,
  acmeLogo,
  flekaLogo,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Frontend Engineer",
    icon: web,
  },
  {
    title: "React & Next.js",
    icon: web,
  },
  {
    title: "Vue 3 & Angular",
    icon: web,
  },
  // {
  //   title: 'Backend Developer',
  //   icon: backend,
  // },
  // {
  //   title: 'Content Creator',
  //   icon: creator,
  // },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "SASS",
    icon: sass,
  },
  // {
  //   name: 'Node JS',
  //   icon: nodejs,
  // },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  // {
  //   name: 'figma',
  //   icon: figma,
  // },
  // {
  //   name: 'docker',
  //   icon: docker,
  // },
];

const experiences = [
  {
    title: "React Developer",
    company_name: "ProfitApp",
    icon: profitappLogo,
    iconBg: "#383E56",
    date: "May 2022 - August 2023",
    points: [
      "React developer in a team of designers, product managers and engineers.",
      "Built a reusable design system from scratch (React, TypeScript, SCSS): shared variables, mixins and component styles that every page of the company website was built on.",
      "Fixed responsive and cross-browser issues across the product and took part in code reviews.",
    ],
  },
  {
    title: "Frontend Developer",
    company_name: "Acme",
    icon: acmeLogo,
    iconBg: "#383E56",
    date: "September 2023 - September 2024",
    points: [
      "Internal HR information system in React, Redux, Tailwind CSS and TypeScript, where the backend schema shapes the UI.",
      "Data table that adapts to backend schema changes instead of hardcoded columns.",
      "Export to Excel, PDF or DOCX, image upload for employee records, and login integration.",
    ],
  },
  {
    title: "Frontend Developer",
    company_name: "Freelance",
    icon: web,
    iconBg: "#383E56",
    date: "September 2024 - January 2025",
    points: [
      "Prezla, an e-commerce MVP for a client: built the whole Next.js/React frontend alone, including vendor dashboards, pricing screens and checkout with payment gateway integration.",
      "Marketing sites in React and Next.js with server-side rendering and a focus on SEO, deployed through GitHub Actions.",
    ],
  },

  {
    title: "Frontend Developer",
    company_name: "Fleka",
    icon: flekaLogo,
    iconBg: "#383E56",
    date: "January 2025 - July 2025",
    points: [
      "Developed and maintained Angular apps for agency clients, both legacy codebases and new builds, with most of the work on load time and rendering speed.",
      "Bundle size down 20-30% through tree shaking, CSS/JS payload down 30-40% through minification.",
      "OnPush change detection, lazy-loaded modules and trackBy on large, often-updating views to cut unnecessary re-renders.",
      "Angular version upgrades on several client projects. The biggest was the Kotor Cable Car site.",
    ],
  },
  {
    title: "Frontend Engineer",
    company_name: "CoreIT",
    icon: web,
    iconBg: "#383E56",
    date: "November 2025 - August 2026",
    points: [
      "Only frontend engineer on a team of three, building an HR platform in Vue 3, TypeScript and Quasar used across the client company.",
      "The UI is driven by process definitions from the API: navigation, form fields and actions come from the schema, so approval rules change without a new frontend release.",
      "Three-step approval flow (submit, review, approve or reject) with OpenID Connect (PKCE) login and role-based access in the UI.",
      "Document module that turns form data into Word and PDF files, with file-explorer-style folders and drag-and-drop upload.",
      "Employee records, contracts and leave tracking: the screens the HR team works in every day.",
    ],
  },
  // {
  //   title: 'Web Developer',
  //   company_name: 'Shopify',
  //   icon: shopify,
  //   iconBg: '#383E56',
  //   date: 'Jan 2022 - Jan 2023',
  //   points: [
  //     'Developing and maintaining web applications using React.js and other related technologies.',
  //     'Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.',
  //     'Implementing responsive design and ensuring cross-browser compatibility.',
  //     'Participating in code reviews and providing constructive feedback to other developers.',
  //   ],
  // },
  // {
  //   title: 'Full stack Developer',
  //   company_name: 'Meta',
  //   icon: meta,
  //   iconBg: '#E6DEDD',
  //   date: 'Jan 2023 - Present',
  //   points: [
  //     'Developing and maintaining web applications using React.js and other related technologies.',
  //     'Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.',
  //     'Implementing responsive design and ensuring cross-browser compatibility.',
  //     'Participating in code reviews and providing constructive feedback to other developers.',
  //   ],
  // },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Employee Lifecycle Platform",
    description:
      "Internal HR platform used company-wide by the client's HR staff: employee records, contracts, leave tracking and documents behind a configurable multi-step approval workflow. Only frontend engineer on a team of three. Client work under NDA.",
    tags: [
      { name: "vue", color: "blue-text-gradient" },
      { name: "typescript", color: "green-text-gradient" },
      { name: "quasar", color: "pink-text-gradient" },
      { name: "pinia", color: "blue-text-gradient" },
    ],
    image: "",
    site_link: "",
    source_code_link: "",
  },
  {
    name: "Prezla, e-commerce MVP",
    description:
      "E-commerce MVP built for a client during freelance work. I built the whole Next.js/React frontend alone: vendor dashboards, pricing screens and checkout with payment gateway integration. Private repository.",
    tags: [
      { name: "nextjs", color: "blue-text-gradient" },
      { name: "react", color: "green-text-gradient" },
      { name: "tanstack query", color: "pink-text-gradient" },
      { name: "typescript", color: "blue-text-gradient" },
      { name: "tailwind", color: "green-text-gradient" },
    ],
    image: "",
    site_link: "",
    source_code_link: "",
  },
  {
    name: "Document Generation Engine",
    description:
      "Module of the same HR platform that turns form and template data into Word and PDF files, inside a file-explorer-style document manager with folders and drag-and-drop upload. Client work under NDA.",
    tags: [
      { name: "vue", color: "blue-text-gradient" },
      { name: "typescript", color: "green-text-gradient" },
      { name: "quasar", color: "pink-text-gradient" },
    ],
    image: "",
    site_link: "",
    source_code_link: "",
  },
  {
    name: "Kadrovska",
    description:
      "HR information system built at Acme in React, Redux, Tailwind CSS and TypeScript: a data table that adapts to backend schema changes, exports to Excel, PDF and DOCX, and image upload for employee records.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "redux", color: "green-text-gradient" },
      { name: "tailwind", color: "pink-text-gradient" },
      { name: "typescript", color: "blue-text-gradient" },
    ],
    image: "",
    site_link: "",
    source_code_link: "",
  },
  {
    name: "Kotor Cable Car",
    description:
      "Public site for the Kotor Cable Car with live status, tickets and visitor info, built at Fleka on Angular with load time and SEO as the main constraints.",
    tags: [
      { name: "angular", color: "blue-text-gradient" },
      { name: "typescript", color: "green-text-gradient" },
      { name: "seo", color: "pink-text-gradient" },
    ],
    image: kotorCableCar,
    site_link: "https://kotorcablecar.me",
    source_code_link: "",
  },
  {
    name: "NOLARI",
    description:
      "Website for a Dubai brand of Japanese thobe fabrics: a fabric catalogue with a page per fabric, and an enquiry list that works as a wholesale cart and opens WhatsApp with the selection already written out.",
    tags: [
      { name: "nextjs", color: "blue-text-gradient" },
      { name: "typescript", color: "green-text-gradient" },
      { name: "tailwind", color: "pink-text-gradient" },
    ],
    image: nolariSite,
    site_link: "https://nolarifabrics.com",
    source_code_link: "",
  },
  {
    name: "Ayori",
    description:
      "Online shop for Japanese thobe fabrics in English and Arabic, where the whole layout flips right-to-left in Arabic. Search, filters, bag, wishlist and checkout, built without a framework.",
    tags: [
      { name: "javascript", color: "blue-text-gradient" },
      { name: "i18n", color: "green-text-gradient" },
      { name: "rtl", color: "pink-text-gradient" },
    ],
    image: ayoriSite,
    site_link: "https://ayorifabrics.com",
    source_code_link: "",
  },
  {
    name: "Custom Shirt Creator",
    description:
      "Real-time 3D shirt designer: pick colors, upload a logo, or generate an image with AI and apply it straight onto the model.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "javascript", color: "green-text-gradient" },
      { name: "threejs", color: "pink-text-gradient" },
      { name: "tailwind", color: "blue-text-gradient" },
    ],
    image: customShirtSite,
    site_link: "https://custom-shirt-creation.netlify.app",
    source_code_link: "https://github.com/DimoRadonjic/threejs_ai_project",
  },
  {
    name: "AI Images Showcase",
    description:
      "Type a name and a prompt, generate an image, and share it to a public feed that shows both the image and the prompt behind it.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "mongodb", color: "green-text-gradient" },
      { name: "netlify-serverless", color: "pink-text-gradient" },
      { name: "tailwind", color: "blue-text-gradient" },
    ],
    image: imageGallery,
    site_link: "https://image-generation-gallery.netlify.app",
    source_code_link: "https://github.com/DimoRadonjic/project_ai_mern_image_generation",
  },
];

// Small apps built in spare time; images are each app's share card in public/side-apps.
const sideApps = [
  { name: "Maquetry", slug: "maquetry", pitch: "Draw a floor plan at real size and get every wall, floor and roof as parts for a laser cutter or a knife, with a 3D preview.", url: "https://maquetry.pages.dev" },
  { name: "Foldkeep", slug: "foldkeep", pitch: "Draw a dungeon on a 3D cutting mat and print numbered floors, walls and doors to fold up for tabletop games.", url: "https://foldkeep.pages.dev" },
  { name: "Rifflebook", slug: "rifflebook", pitch: "Turns a phone video into a flipbook to print and cut at home, with a second hidden film in the same book.", url: "https://rifflebook.pages.dev" },
  { name: "Deskquest", slug: "deskquest", pitch: "One-minute stretch games played in front of the webcam. Body tracking runs on the device, nothing is uploaded.", url: "https://deskquest.pages.dev" },
  { name: "Tuneglide", slug: "tuneglide", pitch: "A singing game: the pitch of your voice steers a paper glider through caves shaped like melodies.", url: "https://tuneglide.pages.dev" },
  { name: "Kanafall", slug: "kanafall", pitch: "Learn to write Japanese kana. Letters fall like rain and pop when you draw them by hand, stroke order included.", url: "https://kanafall.pages.dev" },
  { name: "Packmark", slug: "packmark", pitch: "Moving box labels with a QR code that lists what is inside. Any phone camera can read it, no app needed.", url: "https://packmark.pages.dev" },
  { name: "Tablesmith", slug: "tablesmith", pitch: "Seating planner for weddings and parties: paste the guest list, seat people with a tap, print the table plan.", url: "https://tablesmith-app.pages.dev" },
  { name: "Staynote", slug: "staynote", pitch: "House guide for holiday rental hosts: one guest link, a Wi-Fi QR code and a printable welcome card.", url: "https://staynote-app.pages.dev" },
  { name: "Rotafair", slug: "rotafair", pitch: "Weekly staff schedule for cafés and shops that spreads hours fairly and keeps days off and rest time.", url: "https://rotafair.pages.dev" },
  { name: "Tripstub", slug: "tripstub", pitch: "Trip expense splitter: who paid what, and the fewest payments to make everyone even.", url: "https://tripstub.pages.dev" },
  { name: "Dotwall", slug: "dotwall", pitch: "Habit tracker with daily check-ins, streaks and a printable poster with one dot for every day of the year.", url: "https://dotwall.pages.dev" },
  { name: "Proformly", slug: "proformly", pitch: "Pro-forma invoices and quotes for freelancers, in any currency, saved as a clean PDF.", url: "https://proformly.pages.dev" },
  { name: "Little Wins", slug: "littlewins", pitch: "Printable chore and reward charts for kids: pick the chores, set a reward, print it for the fridge.", url: "https://littlewins-chart.pages.dev" },
];

export { services, technologies, experiences, testimonials, projects, sideApps };
