export interface BlogSection {
  heading: string;
  paragraphs: string[];
  points?: string[];
  code?: {
    language: string;
    source: string;
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  tags: string[];
  sections: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "maintainable-small-web-portals",
    title: "Small Web Portal Maintenance",
    description:
      "Practical guidance for maintaining small PHP and Laravel web portals with MySQL and cPanel, from workflow design and data protection to deployment and testing.",
    datePublished: "2026-12-21",
    tags: ["PHP", "Laravel", "MySQL", "Web development"],
    sections: [
      {
        heading: "Start with the workflow",
        paragraphs: [
          "Before choosing screens or adding features, write down the task the portal needs to support. Identify who performs it, what information they need, and what should happen when a step fails. A short workflow sketch helps keep a small application focused on the people who use it.",
        ],
      },
      {
        heading: "Keep responsibilities understandable",
        paragraphs: [
          "A portal is easier to change when request handling, application rules, and data access have clear responsibilities. In a Laravel application, use the framework's conventions where they help someone else follow the code, and avoid adding layers that do not solve a real problem.",
          "Validate incoming data on the server and make authorization decisions on the server as well. A hidden button or a browser-side check is not an access-control boundary.",
        ],
      },
      {
        heading: "Protect the data",
        paragraphs: [
          "Use database constraints for rules that must remain true even when data is written through different parts of the application. Use transactions when a workflow updates related records together, and rely on parameterized queries or the framework's query tools rather than composing SQL from untrusted input.",
          "Plan how backups are made and, importantly, how a restore would be verified. A backup that has never been tested is an assumption, not a recovery plan.",
        ],
        code: {
          language: "PHP",
          source:
            "$users = DB::table('users')\n    ->where('email', $email)\n    ->get();",
        },
      },
      {
        heading: "Make deployment repeatable",
        paragraphs: [
          "For cPanel-hosted portals, document the deployment steps that matter: required PHP version and extensions, environment configuration, database migrations, writable directories, and any scheduled tasks. Keep credentials and environment-specific secrets out of source control.",
          "A small release checklist can cover the essentials without turning deployment into a complicated process.",
        ],
        points: [
          "Confirm configuration and database connectivity.",
          "Apply migrations deliberately and preserve a recovery path.",
          "Check the main user workflows after deployment.",
          "Review application and web-server logs when something fails.",
        ],
      },
      {
        heading: "Test the important paths",
        paragraphs: [
          "Prioritize tests around the workflows where a mistake would cause confusion or data loss: sign-in, permissions, creating or updating records, and validation failures. Even a concise manual test checklist is useful when automated coverage is not yet in place.",
          "The goal is not to add process for its own sake. It is to make the portal understandable to maintain and dependable for its intended users.",
        ],
      },
    ],
  },
  {
    slug: "first-pass-network-troubleshooting",
    title: "A calm first pass at network troubleshooting",
    description:
      "A practical, low-risk way to narrow common office network issues, from defining scope and checking local connections to documenting a useful handoff.",
    datePublished: "2026-12-21",
    tags: ["IT support", "Networking", "Troubleshooting"],
    sections: [
      {
        heading: "Define what is affected",
        paragraphs: [
          "Start by asking which people, devices, and services are affected. One workstation losing access points toward a different scope than several devices failing at once. Note when the problem began and whether anything changed around that time.",
          "A short, clear description of the symptom is more useful than guessing at a cause before the scope is understood.",
        ],
      },
      {
        heading: "Check the local connection",
        paragraphs: [
          "For a single affected device, verify the basics first: power, cable connections, wireless association, and the device's network configuration. If practical, compare with a known-working device on the same network.",
          "These simple checks can distinguish a device-specific issue from a shared network problem without changing network settings prematurely.",
        ],
      },
      {
        heading: "Narrow down the failing layer",
        paragraphs: [
          "Check whether the device can reach other local resources, whether external connectivity is affected, and whether the issue is limited to one service. If a service name fails but a known-good alternative check works, name resolution may be part of the problem; if all external access fails across devices, investigate shared connectivity and network equipment.",
          "Change one thing at a time and record the result. Untracked changes make it harder to understand whether a troubleshooting step helped.",
        ],
      },
      {
        heading: "Treat email symptoms separately",
        paragraphs: [
          "When only email is affected, separate sending, receiving, and sign-in symptoms before investigating SMTP, IMAP, or POP3 settings. Confirm the account and client configuration against the service's known settings rather than trying arbitrary server or port changes.",
        ],
      },
      {
        heading: "Leave a useful handoff",
        paragraphs: [
          "Record the affected devices or users, the checks performed, any changes made, and what happened afterward. If the issue needs escalation, that concise history gives the next person a reliable starting point.",
        ],
      },
    ],
  },
];

export function getReadingTime(post: BlogPost): number {
  const content = [
    post.title,
    post.description,
    ...post.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.points ?? []),
    ]),
  ].join(" ");
  const wordCount = content.match(/\b[\w'-]+\b/g)?.length ?? 0;

  return Math.max(1, Math.ceil(wordCount / 220));
}
