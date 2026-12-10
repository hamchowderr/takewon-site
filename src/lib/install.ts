/** The prompts that install takewon with an AI coding agent, word for word as the install guide gives them. */
const RULES_SECRET = `- Never print, echo, log or repeat a secret: keys, tokens, passwords, the admin key.
  Check that a secret is set by its name and length only.`;
const READ_GUIDE = `https://github.com/hamchowderr/takewon/blob/main/docs/install-with-ai.md`;
const GH = `  gh api repos/hamchowderr/takewon/contents/docs/install-with-ai.md -H "Accept: application/vnd.github.raw"`;

export const PROMPT_COMPUTER = `Install takewon on this computer. Follow "Path 1: Your Own Computer" in
docs/install-with-ai.md of the GitHub repository hamchowderr/takewon, in order, and
check each step before the next.

Read the guide first. If you cannot open
${READ_GUIDE}, install the
GitHub CLI (step 1.3), ask me to sign in to it (step 1.4), then read it with:
${GH}

Rules:
${RULES_SECRET}
- When a step needs a key only I have, ask me to type it into the app or the file
  myself. Never ask me to paste a secret into this chat.
- Stop and tell me plainly if the computer is below the minimum, or if a step fails.
  Do not guess a fix that is not in the guide.
- Tell me before you run anything with sudo or as administrator.`;

export const PROMPT_SERVER = `Install takewon on my Linux server <user>@<server address>. Follow "Path 2: A Cloud
Server" in docs/install-with-ai.md of the GitHub repository hamchowderr/takewon, in
order, and check each step before the next. Run the server's commands over SSH.

Read the guide first. If you cannot open
${READ_GUIDE}, install the
GitHub CLI on this computer, ask me to sign in to it, then read it with:
${GH}

Rules:
${RULES_SECRET}
- When a step needs a key only I have, ask me to type it into the file on the server
  myself (over SSH). Never ask me to paste a secret into this chat.
- Stop and tell me plainly if the server is below the minimum, or if a step fails.
  Do not guess a fix that is not in the guide.
- Tell me before you run anything with sudo, and before you change the firewall.`;

/** The server install's commands, in order, from the server install guide. */
export const SERVER_COMMANDS: { say: string; run: string }[] = [
  { say: "Get the code", run: "git clone https://github.com/hamchowderr/takewon.git && cd takewon" },
  { say: "Fill in the settings file", run: "cp deploy/.env.example deploy/.env && chmod 600 deploy/.env" },
  { say: "Start the services", run: "docker compose -f deploy/compose.yml --env-file deploy/.env up -d" },
  { say: "Set up the backend", run: "docker compose -f deploy/compose.yml --env-file deploy/.env run --rm setup" },
];
