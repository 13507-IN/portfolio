export const skillsOverview = [
  'React', 'Next.js', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS',
  'Vite', 'Framer Motion', 'Fabric.js', 'Web Workers', 'Bootstrap', 'Chart.js', 'Recharts',
  'Node.js', 'Express', 'Fastify', 'Socket.IO', 'Rust', 'Axum', 'PHP', 'Python', 'REST APIs', 'JWT', 'OAuth 2.0', 'Redis',
  'PostgreSQL', 'IndexedDB', 'MongoDB', 'MySQL', 'Prisma', 'SQLx', 'H3', 'GPS coordinates',
  'Google Gemini', 'Data modeling', 'Responsive design', 'DOM events', 'Git', 'GitHub Actions', 'Vercel', 'Render',
];

export const projectSkills = {
  StepClaim: [
    { name: 'H3', usage: 'Converts GPS coordinates into hexagonal cells that players can capture.' },
    { name: 'Next.js', usage: 'Runs the web interface where players see the live territory map.' },
    { name: 'TypeScript', usage: 'Types the map interface and the services that process activity data.' },
    { name: 'JavaScript', usage: 'Runs the browser interactions and the compiled application code.' },
    { name: 'Node.js', usage: 'Runs the server that receives player activity and publishes live updates.' },
    { name: 'Fastify', usage: 'Handles API requests that record activities and validate territory captures.' },
    { name: 'Socket.IO', usage: 'Broadcasts territory captures and player presence as they change.' },
    { name: 'GPS coordinates', usage: 'Records the player’s route and gives H3 locations to map to territory cells.' },
    { name: 'PostgreSQL', usage: 'Stores territory captures so ownership persists between sessions.' },
  ],
  Funfy: [
    { name: 'Next.js', usage: 'Hosts the storefront and browser-based sticker editor in one web app.' },
    { name: 'TypeScript', usage: 'Adds type checks to the storefront and editor code.' },
    { name: 'Fabric.js', usage: 'Lets users arrange artwork, text, and shapes on a canvas and export their designs.' },
    { name: 'Web Workers', usage: 'Runs background removal off the main thread so the editor stays responsive.' },
    { name: 'IndexedDB', usage: 'Keeps cart selections in the browser across page refreshes.' },
  ],
  Clip: [
    { name: 'Rust', usage: 'Runs the URL shortening service and its in-memory redirect cache.' },
    { name: 'Axum', usage: 'Handles the HTTP routes that create short links and resolve redirects.' },
    { name: 'SQLx', usage: 'Runs asynchronous queries for link persistence and redirect analytics.' },
    { name: 'PostgreSQL', usage: 'Stores short links and analytics beyond the in-memory cache.' },
  ],
  CampusSpace: [
    { name: 'Mobile-first design', usage: 'Makes posting a listing quick enough for students to do between classes.' },
    { name: 'Listings', usage: 'Organizes campus listings by category with a photo and price for each item.' },
    { name: 'Events', usage: 'Gives students a campus events feed alongside the marketplace.' },
    { name: 'Direct messaging', usage: 'Lets buyers and sellers coordinate trades without sharing their phone numbers publicly.' },
    { name: 'Data modeling', usage: 'Structures the information behind listings, student profiles, and campus activity.' },
  ],
  ScholarCatalyst: [
    { name: 'React', usage: 'Builds the scholarship search, student profile, and application tracking pages.' },
    { name: 'Express', usage: 'Provides the backend that supports the scholarship and student tools.' },
    { name: 'MongoDB', usage: 'Stores the platform data used by the Express backend.' },
    { name: 'Document handling', usage: 'Supports the student document vault, where application materials can be kept together.' },
  ],
  InceptIQ: [
    { name: 'React', usage: 'Builds the analysis dashboard and Hackathon War Room.' },
    { name: 'Node.js', usage: 'Runs the backend that processes startup idea analyses.' },
    { name: 'Express', usage: 'Receives idea submissions and returns structured results to the dashboard.' },
    { name: 'Google Gemini', usage: 'Produces structured feasibility scores, competitor comparisons, and risk assessments.' },
    { name: 'Recharts', usage: 'Turns analysis scores and comparisons into charts people can explore.' },
  ],
  'Rishiraj Auth': [
    { name: 'Node.js', usage: 'Runs the authentication service.' },
    { name: 'Express', usage: 'Provides routing and middleware for authentication and role checks.' },
    { name: 'JWT', usage: 'Represents short-lived access tokens alongside a rotating refresh-token flow.' },
    { name: 'Prisma', usage: 'Connects the service to its PostgreSQL data layer.' },
    { name: 'OAuth 2.0', usage: 'Enables sign-in through Google.' },
    { name: 'PostgreSQL', usage: 'Persists account and session data used by the authentication service.' },
  ],
  FinMate: [
    { name: 'PHP', usage: 'Handles account sign-in and workflows for transactions, budgets, and savings goals.' },
    { name: 'MySQL', usage: 'Stores income and expense records, budgets, and savings goals.' },
    { name: 'Chart.js', usage: 'Visualizes financial activity in the dashboard and reports.' },
    { name: 'Bootstrap', usage: 'Helps the finance dashboard and forms adapt to different screen sizes.' },
  ],
  TaskMaster: [
    { name: 'JavaScript', usage: 'Controls the task manager without a frontend framework.' },
    { name: 'HTML', usage: 'Structures the task controls and list.' },
    { name: 'CSS', usage: 'Keeps the task interface readable and responsive across screen sizes.' },
    { name: 'DOM events', usage: 'Connects user actions to updates in the visible task list.' },
  ],
  Barcelona: [
    { name: 'Python', usage: 'Gathers football data for the club-focused site.' },
    { name: 'JavaScript', usage: 'Supports interactions in the web interface.' },
    { name: 'Match data', usage: 'Brings match information and squad data together in one view.' },
    { name: 'Responsive design', usage: 'Adapts the football site for desktop and smaller screens.' },
  ],
  CommunitySync: [
    { name: 'Status tracking', usage: 'Lets residents follow reported issues through investigation and resolution.' },
    { name: 'Maps', usage: 'Shows local issues in their geographic context.' },
    { name: 'Reports', usage: 'Lets residents submit civic problems for review by local authorities.' },
    { name: 'Dashboards', usage: 'Summarizes reported issues and resolution progress for the people working on them.' },
  ],
};

// The order work moves through each project. Skills left out support the whole run.
export const projectFlows = {
  StepClaim: ['GPS coordinates', 'H3', 'Fastify', 'PostgreSQL', 'Socket.IO', 'Next.js'],
  Funfy: ['Next.js', 'Fabric.js', 'Web Workers', 'IndexedDB'],
  Clip: ['Axum', 'Rust', 'SQLx', 'PostgreSQL'],
  CampusSpace: ['Mobile-first design', 'Listings', 'Direct messaging', 'Events'],
  ScholarCatalyst: ['React', 'Document handling', 'Express', 'MongoDB'],
  InceptIQ: ['React', 'Express', 'Node.js', 'Google Gemini', 'Recharts'],
  'Rishiraj Auth': ['OAuth 2.0', 'Express', 'JWT', 'Prisma', 'PostgreSQL'],
  FinMate: ['Bootstrap', 'PHP', 'MySQL', 'Chart.js'],
  TaskMaster: ['HTML', 'CSS', 'DOM events', 'JavaScript'],
  Barcelona: ['Python', 'Match data', 'JavaScript', 'Responsive design'],
  CommunitySync: ['Reports', 'Maps', 'Status tracking', 'Dashboards'],
};
