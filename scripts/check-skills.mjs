import { readdir, readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const skillsRoot = resolve(root, "plugins/agency-os/skills");
const expected = [
  "agency-os-operations",
  "agenzia",
  "aggiorna-lavoro",
  "archivio",
  "brandbook",
  "business",
  "calendario",
  "chat",
  "cliente",
  "contatti",
  "contratto",
  "daily-brief",
  "documenti",
  "economics",
  "inbox",
  "lezioni",
  "marketing",
  "meeting",
  "notifiche",
  "ped-social",
  "pianifica",
  "presentazioni",
  "preventivo",
  "profilo",
  "progetto",
  "report-cliente",
  "sales",
  "strategia",
  "task",
  "team"
];
const mcpSkills = new Set(expected);

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function validateLinks(path, content) {
  const links = [...content.matchAll(/\[[^\]]+\]\(([^)]+\.md)\)/g)].map((match) => match[1]);
  for (const link of links) {
    const target = resolve(dirname(path), link);
    await readFile(target, "utf8").catch(() => {
      throw new Error(`Riferimento non risolto in ${path}: ${link}`);
    });
  }
}

const found = (await readdir(skillsRoot, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();
assert(JSON.stringify(found) === JSON.stringify(expected), `Set di skill inatteso: ${found.join(", ")}`);

for (const name of expected) {
  const skillPath = resolve(skillsRoot, name, "SKILL.md");
  const metadataPath = resolve(skillsRoot, name, "agents/openai.yaml");
  const skill = await readFile(skillPath, "utf8");
  const metadata = await readFile(metadataPath, "utf8");
  const frontmatter = skill.match(/^---\n([\s\S]*?)\n---/);
  assert(frontmatter, `${name}: frontmatter assente.`);
  assert(new RegExp(`^name: ${name}$`, "m").test(frontmatter[1]), `${name}: nome frontmatter divergente.`);
  assert(/^description: .{40,}$/m.test(frontmatter[1]), `${name}: descrizione non discriminante.`);
  assert(!skill.includes("[TODO:"), `${name}: placeholder residuo.`);
  assert(metadata.includes(`$${name}`), `${name}: default prompt non invoca la skill.`);
  assert(metadata.includes("allow_implicit_invocation: true"), `${name}: policy implicita assente.`);
  if (mcpSkills.has(name)) {
    assert(metadata.includes('value: "agency-os"'), `${name}: dipendenza MCP assente.`);
    assert(metadata.includes('url: "https://agency-os.it/mcp"'), `${name}: endpoint MCP assente.`);
  }
  await validateLinks(skillPath, skill);
  // Anche i riferimenti condivisi devono avere link interni risolvibili.
}

console.log(`Skill verificate: ${expected.length}, metadati e riferimenti coerenti.`);

async function validateReferenceTree(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = resolve(dir, entry.name);
    if (entry.isDirectory()) await validateReferenceTree(path);
    else if (entry.name.endsWith(".md")) await validateLinks(path, await readFile(path, "utf8"));
  }
}
await validateReferenceTree(resolve(skillsRoot, "agency-os-operations/references"));
