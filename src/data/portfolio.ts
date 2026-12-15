export type Profile = {
  name: string;
  chineseName: string;
  role: string;
  description: string;
};

export type SkillGroup = {
  name: string;
  description: string;
  skills: string[];
};

export type Capability = {
  number: string;
  /** A single decorative character, shown large beside the card. */
  glyph: string;
  /** What the glyph means, so the decoration is not a mystery. */
  glyphMeaning: string;
  title: string;
  description: string;
};

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  challenge: string;
  approach: string;
  highlights: string[];
};

export type ApproachStep = {
  title: string;
  description: string;
};

export const approach: ApproachStep[] = [
  {
    title: "Understand the problem first.",
    description:
      "Before any code, I want to know what the system actually has to do, what the data looks like, and who is going to rely on it.",
  },
  {
    title: "Build it so the next person can follow.",
    description:
      "Clear endpoints, deliberate queries, a structure that does not need a tour guide. Usually that next person is me, six weeks later.",
  },
  {
    title: "Measure, then improve.",
    description:
      "Check the behaviour, read the execution plan, and change what the evidence points to rather than what I guess. Then look again.",
  },
];

export const profile: Profile = {
  name: "Luke",
  chineseName: "嘉乐",
  role: "Backend Developer",
  description:
    "I build APIs, work with databases, and enjoy making systems fast and reliable.",
};

export const contactDetails = {
  email: "lacpham985@gmail.com",
};

export const skillGroups: SkillGroup[] = [
  {
    name: "Backend & languages",
    description: "What most of my code is written in.",
    skills: [
      "TypeScript",
      "JavaScript",
      "Node.js",
      "NestJS",
      "Express.js",
      "C#",
    ],
  },
  {
    name: "Databases & caching",
    description: "Where the data lives, and how quickly it comes back.",
    skills: ["SQL", "PostgreSQL", "Oracle", "Neon", "Redis"],
  },
  {
    name: "Tools & delivery",
    description: "Getting code from my machine to a running service.",
    skills: ["Docker", "Postman", "Git", "HTML5", "CSS3"],
  },
];

export const capabilities: Capability[] = [
  {
    number: "01",
    glyph: "通",
    glyphMeaning: "to connect",
    title: "APIs that read clearly.",
    description:
      "RESTful APIs with NestJS, Express, TypeScript, and C#. I want an endpoint to say what it does, and an error to say what went wrong.",
  },
  {
    number: "02",
    glyph: "库",
    glyphMeaning: "a storehouse",
    title: "Queries that don’t keep you waiting.",
    description:
      "SQL on PostgreSQL, Neon, and Oracle. When something is slow, I read the indexes and the execution plan to see where the time actually goes.",
  },
  {
    number: "03",
    glyph: "速",
    glyphMeaning: "swift",
    title: "Caching, where it actually helps.",
    description:
      "Redis to take load off the database and answer faster, while staying honest about what is safe to cache and when it has to be refreshed.",
  },
  {
    number: "04",
    glyph: "器",
    glyphMeaning: "tools",
    title: "Getting it out the door.",
    description:
      "Testing and documenting APIs in Postman, packaging apps with Docker, deploying them to a server, and keeping the history tidy in Git.",
  },
];

// These are clearly labelled concept studies, not claims of completed client work.
// Replace them with verified projects and repository links as they become available.
export const projects: Project[] = [
  {
    id: "rest-api",
    title: "The API, underneath.",
    category: "Concept study · API design",
    description:
      "An exploration of the small decisions that make a REST API clear, testable, and easier to maintain.",
    stack: ["NestJS", "TypeScript", "Postman"],
    challenge:
      "How should an API stay understandable as its endpoints and business rules grow?",
    approach:
      "This concept study outlines a modular NestJS service with explicit request validation, consistent error responses, and a Postman collection for repeatable checks.",
    highlights: [
      "Separate routing, business logic, and data access.",
      "Define useful validation and error responses.",
      "Document request examples and expected responses.",
    ],
  },
  {
    id: "query-lab",
    title: "A closer look at queries.",
    category: "Concept study · Database performance",
    description:
      "A practical approach to reading execution plans and understanding what makes a SQL query expensive.",
    stack: ["PostgreSQL", "SQL", "Neon"],
    challenge:
      "How can a slow query be improved without guessing which index might help?",
    approach:
      "This concept study starts with a query and representative data, inspects its execution plan, and compares indexing and query changes against the same workload. No performance results are claimed here.",
    highlights: [
      "Read execution plans before making changes.",
      "Consider indexes alongside query and schema design.",
      "Compare query behavior with representative data.",
    ],
  },
  {
    id: "cache-layer",
    title: "One request, less waiting.",
    category: "Concept study · Caching",
    description:
      "Thinking through a Redis cache layer that reduces repeated reads while keeping refresh behavior explicit.",
    stack: ["Redis", "Node.js", "Docker"],
    challenge:
      "How can repeated requests avoid unnecessary database work without hiding stale data?",
    approach:
      "This concept study describes a cache-aside flow, deliberate key naming, expiration rules, and invalidation after writes. It also considers how the API should behave when the cache is unavailable.",
    highlights: [
      "Make cache keys and expiration rules predictable.",
      "Invalidate affected entries after data changes.",
      "Allow database reads when the cache is unavailable.",
    ],
  },
];
