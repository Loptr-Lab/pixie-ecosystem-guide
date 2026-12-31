import { copyFileSync, cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { FOCUS_AREAS, PIXIE_ROLES } from "../src/data.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "public");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function renderFocusArea(area, index) {
  return `<li class="focus-item"><span class="focus-number">${String(index + 1).padStart(2, "0")}</span><span class="focus-name">${escapeHtml(area)}</span></li>`;
}

function renderRole(role) {
  const links = role.links.map((item, index) => {
    const className = index === 0 ? "role-primary-link" : "role-secondary-link";
    return `<a class="${className}" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.label)}</a>`;
  }).join("");

  return `<article class="role-card" id="role-${escapeHtml(role.id)}"><div class="role-card-heading"><span class="stage-label">${escapeHtml(role.stage)}</span><span class="role-spark" aria-hidden="true">✳</span></div><h3>${escapeHtml(role.name)}</h3><p class="role-project">${escapeHtml(role.project)}</p><p class="role-summary">${escapeHtml(role.summary)}</p><p class="role-boundary"><strong>A helpful limit: </strong>${escapeHtml(role.boundary)}</p><div class="role-links">${links}</div></article>`;
}

rmSync(output, { recursive: true, force: true });
mkdirSync(path.join(output, "src"), { recursive: true });
mkdirSync(path.join(output, "assets"), { recursive: true });

const sourceHtml = readFileSync(path.join(root, "index.html"), "utf8");
const focusPlaceholder = '<ul class="focus-list" id="focus-list" aria-label="Creative areas in the Loptr Lab ecosystem"></ul>';
const rolePlaceholder = '<div class="role-grid" id="role-results" aria-label="PIXIE roles across separate projects"></div>';
if (!sourceHtml.includes(focusPlaceholder) || !sourceHtml.includes(rolePlaceholder)) {
  throw new Error("Could not find the focus-area or role-card placeholder in index.html.");
}

const builtHtml = sourceHtml
  .replace(focusPlaceholder, `<ul class="focus-list" id="focus-list" aria-label="Creative areas in the Loptr Lab ecosystem">${FOCUS_AREAS.map(renderFocusArea).join("")}</ul>`)
  .replace(rolePlaceholder, `<div class="role-grid" id="role-results" aria-label="PIXIE roles across separate projects">${PIXIE_ROLES.map(renderRole).join("")}</div>`);
writeFileSync(path.join(output, "index.html"), builtHtml);
copyFileSync(path.join(root, "pixie-character.html"), path.join(output, "pixie-character.html"));
for (const file of ["pixie-character.md", "pixie-character.json"]) copyFileSync(path.join(root, file), path.join(output, file));

for (const file of ["manus-routes.json", "logo.svg"]) {
  copyFileSync(path.join(root, file), path.join(output, file));
}
for (const file of ["app.js", "data.js", "pixie-kit.js"]) {
  copyFileSync(path.join(root, "src", file), path.join(output, "src", file));
}
copyFileSync(path.join(root, "apps", "companion", "app", "globals.css"), path.join(output, "src", "styles.css"));
copyFileSync(path.join(root, "assets", "pixie-ecosystem.jpeg"), path.join(output, "assets", "pixie-ecosystem.jpeg"));

console.log("Static PIXIE guide built in public/ with the page content present in its initial HTML.");

for (const file of ["make-room-for-the-work.pdf", "make-room-for-the-work.html"]) copyFileSync(path.join(root, "assets", file), path.join(output, "assets", file));


copyFileSync(path.join(root, "assets", "pixie-sigil-proposal.png"), path.join(output, "assets", "pixie-sigil-proposal.png"));

copyFileSync(path.join(root, "assets", "pixie-hero-proposal.png"), path.join(output, "assets", "pixie-hero-proposal.png"));
copyFileSync(path.join(root, "assets", "pixie-forms-proposal.webp"), path.join(output, "assets", "pixie-forms-proposal.webp"));

// Public specification only; no Companion runtime or release-gate changes.
for (const file of ["evidence-package.schema.json", "evidence-workflow.md", "evidence-workflow.html"]) copyFileSync(path.join(root, "assets", file), path.join(output, "assets", file));

for (const file of ["pixie-kit-human-turnaround.webp","pixie-kit-ethereal.webp","pixie-kit-hologram.webp","pixie-kit-sigil-starburst.webp","pixie-kit-sigil-swept.webp","pixie-kit-sigil-portrait.webp","pixie-phuck-howd-you-get-in-here.webp"]) {
  copyFileSync(path.join(root, "assets", file), path.join(output, "assets", file));
}

cpSync(path.join(root, "assets", "akasha"), path.join(output, "assets", "akasha"), { recursive: true });

// Character-kit playback assets must ship beside the kit page.
for (const file of ["PIXIE-cinematic-01-kit.mp4", "PIXIE-cinematic-01-poster.jpg", "pixie-sketchbook-pencil-study.webp"]) {
  copyFileSync(path.join(root, "assets", file), path.join(output, "assets", file));
}
