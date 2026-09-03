export const EXPERIENCE = [
  {
    role: "Software Development Intern",
    org: "NIC Tripura (National Informatics Centre)",
    period: "Internship",
    desc: "Worked on the SCMS Indent Approval & Real-Time Notification System — a role-based supply chain indent-approval platform with an event-driven notification service using RabbitMQ and Socket.io. Built JWT-secured REST APIs and handled real-time approval workflows.",
    tags: ["Node.js", "Express.js", "MongoDB", "RabbitMQ", "Socket.io", "JWT"],
  },
];

export const EDUCATION = [
  {
    degree: "B.Tech, Computer Science & Engineering",
    school: "Indian Institute of Information Technology (IIIT)",
    period: "Currently pursuing",
    detail: "CGPA: 7.92",
  },
  {
    degree: "Class XII",
    school: "Bihar Public School, Siwan",
    period: "Higher Secondary",
    detail: "82.6%",
  },
  {
    degree: "Class X",
    school: "Don Bosco High School, Siwan",
    period: "Secondary",
    detail: "89.4%",
  },
];

export const SKILLS = [
  {
    icon: "⚛️",
    name: "Frontend",
    desc: "React, Next.js, TypeScript, Tailwind CSS",
    level: 0.92,
  },
  {
    icon: "🖥️",
    name: "Backend",
    desc: "Node.js, Express, REST APIs, GraphQL",
    level: 0.85,
  },
  {
    icon: "🗄️",
    name: "Databases",
    desc: "PostgreSQL, MongoDB, Redis, Prisma",
    level: 0.8,
  },
  {
    icon: "☁️",
    name: "Cloud & DevOps",
    desc: "AWS, Docker, CI/CD, Terraform",
    level: 0.75,
  },
  {
    icon: "🌿",
    name: "Version Control",
    desc: "Git, GitHub, code reviews, monorepos",
    level: 0.95,
  },
  {
    icon: "💻",
    name: "Languages",
    desc: "JavaScript, TypeScript, Python, Bash",
    level: 0.88,
  },
];

export const PROJECTS = [
  {
    tag: "Web App",
    title: "Mosque Donation Platform",
    desc: "A community-driven donation platform that enables students and alumni to contribute to the mosque online, receive automated Friday donation reminders, and track donation history securely.",
    stack: ["React", "Node.js", "Firebase Auth", "MongoDB", "Razorpay"],
    link: "https://mosque-donation-tawny.vercel.app/",
  },
  {
    tag: "Browser Extension",
    title: "YouTube Auto Skip",
    desc: "Developed a Chrome extension that automatically detects and skips YouTube advertisements by simulating user clicks through the Chrome Debugger API, delivering a seamless viewing experience without manual interaction.",
    stack: [
      "JavaScript",
      "Chrome Manifest V3",
      "Chrome Debugger API",
      "Service Worker",
      "chrome.storage.local",
      "HTML",
      "CSS",
    ],
    link: "https://github.com/sheikh-kaif/youtube-auto-ad-skipper-extension",
  },
  {
    tag: "Web App",
    title: "Desi FM",
    desc: "A nostalgic online radio platform featuring four unique stations—Tractor Wala FM, Engineer FM, Char Dost FM, and Desi Akhara FM. Each station delivers a curated atmosphere through themed music, dynamic time-based backgrounds, and an immersive listening experience inspired by Indian culture and everyday life.",
    stack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Audio Streaming",
      "Responsive Design",
      "GitHub",
      "Vercel",
    ],
    link: "https://desi-fm.vercel.app/",
  },
  {
    tag: "Full Stack",
    title: "National Digital Health Record & Healthcare Analytics Platform",
    desc: "Developed a role-based healthcare management platform enabling patients, doctors, and administrators to securely manage digital health records. Implemented JWT authentication, appointment booking, doctor verification workflows, prescription and report uploads, patient history tracking, and analytics dashboards powered by MongoDB aggregation pipelines.",
    stack: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Cloudinary",
      "MongoDB Atlas",
      "Render",
      "Vercel",
    ],
    link: "https://health-platform-gray.vercel.app/",
  },
  {
    tag: "Full Stack",
    title: "SCMS Indent Approval & Real-Time Notification System",
    desc: "Built a role-based supply chain indent-approval system with an event-driven notification service. Employees raise stock indents, which are routed through RabbitMQ (topic exchange with durable queues) to a dedicated consumer that persists notifications to MongoDB and pushes them instantly to the approver via authenticated Socket.io connections. Implemented JWT-secured REST APIs, bcrypt password hashing, live online-user tracking, and automatic in-memory fallbacks for both MongoDB and RabbitMQ so the app degrades gracefully instead of failing when either service is down.",
    stack: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "RabbitMQ",
      "Socket.io",
      "JWT",
      "bcryptjs",
    ],
    link: "https://github.com/sheikh-kaif/SCMS-integration-with-Real-Time-Notification-System",
  },
  {
    tag: "Full Stack",
    title: "Momentum — Planner & Habit Tracker",
    desc: "Built a full-stack productivity and personal management PWA that combines habit tracking, to-do management, expense tracking, and a focus timer in a unified daily dashboard. Implemented JWT-based authentication, RESTful APIs, persistent user data with MongoDB, theme customization, and a Flip Clock focus timer with local state persistence. Added PWA capabilities for an app-like experience, responsive React UI with Tailwind CSS, and graceful handling of offline/connection failures to provide a reliable experience.",
    stack: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "PWA",
      "Axios",
    ],
    link: "https://momentum-blue-theta.vercel.app/",
  },
];
