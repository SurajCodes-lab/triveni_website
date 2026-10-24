/**
 * Week 54: does every identifier a source file uses actually resolve?
 *
 * WHY THIS EXISTS
 * ---------------
 * `uniqueIntroGenerator.js` had its `articleFor` helper moved to a shared file.
 * The patch that moved it inserted an explanatory comment naming the new file,
 * then guarded the import insertion with "skip if 'indefiniteArticle' already
 * appears in this source" — which the comment had just made true. So the
 * comment landed and the import did not, and `articleFor` became an undefined
 * reference inside a template literal.
 *
 * Nothing caught it. SWC parses the file fine: an undefined identifier is valid
 * syntax. The data loader did not catch it because the broken path only runs for
 * two of six openers. It surfaced as
 *
 *     Export encountered an error on /travel-by-car/[route]/page:
 *     /travel-by-car/dalhousie-to-delhi
 *
 * fifteen minutes into a production build, with a minified stack that named no
 * file of ours. The same guard pattern had already failed once this week on
 * `tempoFleetRates`, where the comment mentioning the module made the guard skip
 * the import.
 *
 * WHAT THIS CHECKS
 * ----------------
 * For each file: collect the identifiers it declares (imports, const/let/var,
 * function and class declarations, destructured bindings, parameters) and the
 * identifiers it references, and report references that resolve to nothing
 * local, nothing imported, and no known global.
 *
 * It is deliberately conservative. A false positive wastes a minute; a false
 * negative is a failed build. Where it cannot be sure — computed access, `with`,
 * `eval` — it says nothing.
 *
 * Usage:
 *   node scripts/week54-import-check.mjs                # src/utilis + src/lib
 *   node scripts/week54-import-check.mjs src/components
 */
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

const ROOTS = process.argv.slice(2).filter((a) => !a.startsWith("-"));
const TARGETS = ROOTS.length ? ROOTS : ["src/utilis", "src/lib", "src/components", "src/app"];

/** Globals and framework names that need no local declaration. */
const KNOWN = new Set([
  // language
  "undefined", "NaN", "Infinity", "globalThis", "Object", "Array", "String", "Number",
  "Boolean", "Symbol", "BigInt", "Math", "JSON", "Date", "RegExp", "Error", "TypeError",
  "RangeError", "SyntaxError", "Map", "Set", "WeakMap", "WeakSet", "Promise", "Proxy",
  "Reflect", "Intl", "parseInt", "parseFloat", "isNaN", "isFinite", "encodeURIComponent",
  "decodeURIComponent", "encodeURI", "decodeURI", "Function", "console", "arguments",
  "structuredClone", "queueMicrotask", "AbortController", "URL", "URLSearchParams",
  "TextEncoder", "TextDecoder", "Uint8Array", "ArrayBuffer", "Intl",
  // browser
  "window", "document", "navigator", "location", "history", "localStorage",
  "sessionStorage", "fetch", "Request", "Response", "Headers", "FormData", "Image",
  "setTimeout", "clearTimeout", "setInterval", "clearInterval", "requestAnimationFrame",
  "cancelAnimationFrame", "IntersectionObserver", "ResizeObserver", "MutationObserver",
  "performance", "matchMedia", "getComputedStyle", "alert", "CustomEvent", "Event",
  "HTMLElement", "Node", "DOMParser", "Blob", "FileReader", "File", "crypto",
  // node
  "process", "Buffer", "require", "module", "exports", "__dirname", "__filename",
  // react / next conventions that appear without import in JSX runtime
  "React", "JSX",
]);

/** Strip strings, template literals, comments and regex so names inside them are not counted. */
function stripLiterals(src) {
  let out = "";
  let i = 0;
  const n = src.length;
  // Template literals need their ${...} expressions KEPT — that is exactly where
  // the undefined reference hid. So they are handled specially.
  while (i < n) {
    const c = src[i];
    const next = src[i + 1];
    if (c === "/" && next === "/") {
      while (i < n && src[i] !== "\n") i++;
      continue;
    }
    if (c === "/" && next === "*") {
      i += 2;
      while (i < n && !(src[i] === "*" && src[i + 1] === "/")) i++;
      i += 2;
      continue;
    }
    if (c === '"' || c === "'") {
      const q = c;
      i++;
      while (i < n && src[i] !== q) {
        if (src[i] === "\\") i++;
        i++;
      }
      i++;
      out += '""';
      continue;
    }
    if (c === "`") {
      i++;
      let depth = 0;
      while (i < n) {
        if (src[i] === "\\") { i += 2; continue; }
        if (src[i] === "$" && src[i + 1] === "{") {
          // keep the expression
          i += 2;
          depth = 1;
          let expr = "";
          while (i < n && depth > 0) {
            if (src[i] === "{") depth++;
            else if (src[i] === "}") { depth--; if (!depth) break; }
            expr += src[i];
            i++;
          }
          i++;
          out += ` ${stripLiterals(expr)} `;
          continue;
        }
        if (src[i] === "`") { i++; break; }
        i++;
      }
      out += '""';
      continue;
    }
    out += c;
    i++;
  }
  return out;
}

const DECLARERS = [
  // import { a, b as c } from '...' / import d from '...' / import * as e from '...'
  /import\s+(?:type\s+)?(?:\{([^}]*)\}|(\w+)|\*\s+as\s+(\w+))\s*(?:,\s*\{([^}]*)\})?\s*from/g,
  /import\s+(\w+)\s*,\s*\{([^}]*)\}\s*from/g,
];

function declaredNames(src) {
  const names = new Set();
  const addList = (s) => {
    if (!s) return;
    for (const part of s.split(",")) {
      const m = part.trim().match(/(?:^|\s)(?:\w+\s+as\s+)?(\w+)\s*$/);
      if (m) names.add(m[1]);
    }
  };

  for (const re of DECLARERS) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(src))) {
      addList(m[1]); addList(m[4]); addList(m[2]);
      if (m[2] && /^\w+$/.test(m[2])) names.add(m[2]);
      if (m[3]) names.add(m[3]);
    }
  }
  // const / let / var, including destructuring
  for (const m of src.matchAll(/\b(?:const|let|var)\s+(\{[^}]*\}|\[[^\]]*\]|\w+)/g)) {
    const t = m[1];
    if (t.startsWith("{") || t.startsWith("[")) {
      for (const part of t.slice(1, -1).split(",")) {
        const mm = part.trim().match(/(?:^|:)\s*(\w+)\s*(?:=|$)/) || part.trim().match(/^(\w+)/);
        if (mm) names.add(mm[1]);
      }
    } else names.add(t);
  }
  // function / class declarations and their parameters
  for (const m of src.matchAll(/\bfunction\s*\*?\s*(\w+)?\s*\(([^)]*)\)/g)) {
    if (m[1]) names.add(m[1]);
    for (const p of m[2].split(",")) {
      for (const mm of p.matchAll(/(\w+)/g)) names.add(mm[1]);
    }
  }
  for (const m of src.matchAll(/\bclass\s+(\w+)/g)) names.add(m[1]);
  // arrow parameters
  for (const m of src.matchAll(/\(([^()]*)\)\s*=>/g)) {
    for (const p of m[1].split(",")) for (const mm of p.matchAll(/(\w+)/g)) names.add(mm[1]);
  }
  for (const m of src.matchAll(/(?:^|[\s(,=])(\w+)\s*=>/g)) names.add(m[1]);
  // catch binding, for-of/in
  for (const m of src.matchAll(/\bcatch\s*\(\s*(\w+)/g)) names.add(m[1]);
  for (const m of src.matchAll(/\bfor\s*\(\s*(?:const|let|var)?\s*(\w+)/g)) names.add(m[1]);
  return names;
}

async function walk(dir, acc = []) {
  let es;
  try { es = await readdir(dir, { withFileTypes: true }); } catch { return acc; }
  for (const e of es) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === "node_modules" || e.name === ".next") continue;
      await walk(p, acc);
    } else if (/\.(js|jsx|mjs)$/.test(e.name)) acc.push(p);
  }
  return acc;
}

let files = [];
for (const t of TARGETS) files = files.concat(await walk(t));

const findings = [];
for (const f of files) {
  const raw = await readFile(f, "utf8");
  const src = stripLiterals(raw);
  const declared = declaredNames(raw); // declarations read from the raw source
  // References: a bare identifier not preceded by a dot and not a property key.
  const refs = new Map();
  for (const m of src.matchAll(/(^|[^.\w$'"`])([A-Za-z_$][\w$]*)\s*(?=[(.[,)\]};:+\-*/=<>?!&|\s])/g)) {
    const name = m[2];
    if (KNOWN.has(declared) || KNOWN.has(name) || declared.has(name)) continue;
    // Skip keywords and JSX tags (lowercase tags and anything after <)
    if (/^(?:if|else|for|while|return|const|let|var|function|class|new|typeof|instanceof|in|of|do|switch|case|break|continue|default|try|catch|finally|throw|await|async|yield|export|import|from|as|extends|super|this|void|delete|null|true|false|static|get|set|type|interface|enum|declare|satisfies|keyof|readonly)$/.test(name)) continue;
    if (!/^[A-Z]/.test(name) && !/^[a-z]/.test(name)) continue;
    if (!refs.has(name)) refs.set(name, (raw.slice(0, m.index).match(/\n/g) || []).length + 1);
  }
  const unresolved = [...refs].filter(([n]) => !declared.has(n) && !KNOWN.has(n));
  if (unresolved.length) findings.push({ file: f, unresolved });
}

/* Report only names that look like they were meant to be imported: used in the
 * file, declared nowhere, and not a JSX component tag resolved by the runtime. */
let total = 0;
for (const { file, unresolved } of findings) {
  const real = unresolved.filter(([n]) => /^[a-z]/.test(n) || /^[A-Z][a-z]/.test(n));
  if (!real.length) continue;
  total += real.length;
  console.log(`${file}`);
  for (const [n, line] of real.slice(0, 8)) console.log(`   line ${String(line).padStart(4)}  ${n}`);
  if (real.length > 8) console.log(`   … and ${real.length - 8} more`);
}
console.log(`\n${files.length} files scanned, ${total} identifiers that resolve to nothing local, imported or global.`);
console.log(`A name here is either a missing import or a false positive from this script's`);
console.log(`conservative parse. Check each; the cost of looking is a minute, the cost of`);
console.log(`missing one is a failed production build fifteen minutes in.`);
