// manifest.mjs
// Builds assets/projects.json — the single source of truth the showcase UI reads.
// Per project: slug, name, tagline, category, type, accent color, tech stack (with
// versions read from each project's package.json), Google Fonts, CDN sources, features.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();

// Curated metadata for the 12 projects.
const META = [
  { slug: 'apex-prime-fitness', name: 'Apex Prime Fitness', tagline: 'Premium gym & fitness landing page with neon-lime branding.', category: 'Fitness', type: 'React/Vite/TS', accent: '#a3e635', fonts: ['Inter'], cdn: ['Google Fonts'], features: ['Responsive','Animations','Hero','Pricing','Trainers'] },
  { slug: 'ink-rose-tattoo-studio', name: 'Ink & Rose Tattoo Studio', tagline: 'Premium tattoo studio with elegant rose-gold aesthetics.', category: 'Studio', type: 'React/Vite/TS', accent: '#f43f5e', fonts: ['Playfair Display','Lato'], cdn: ['Google Fonts'], features: ['Responsive','Gallery','Booking','Testimonials'] },
  { slug: 'lumina-luxe-spa', name: 'Lumina Luxe Spa', tagline: 'Luxurious salon & spa with champagne accents.', category: 'Beauty & Spa', type: 'React/Vite/TS', accent: '#c8a96a', fonts: ['Cormorant Garamond','Outfit'], cdn: ['Google Fonts'], features: ['Responsive','Services','Pricing','Testimonials'] },
  { slug: 'vibeflow-music-app', name: 'VibeFlow Music', tagline: 'Futuristic music app landing with neon motion.', category: 'Music', type: 'React/Vite/TS', accent: '#bd00ff', fonts: ['Outfit'], cdn: ['Google Fonts'], features: ['Responsive','Showcase','Pricing','Playlists'] },
  { slug: 'pulse-pads-studio', name: 'Pulse Pads Studio', tagline: 'Interactive beat-pad sequencer using the Web Audio API.', category: 'Audio Tool', type: 'React/Vite/TS', accent: '#00f3ff', fonts: ['Inter'], cdn: ['Google Fonts'], features: ['Web Audio API','Sequencer','Mixer','Keyboard'] },
  { slug: 'freelance-developer-landing', name: 'Freelance Developer Landing', tagline: 'Agency landing page for a freelance developer brand.', category: 'Agency', type: 'React/Vite/TS', accent: '#6366f1', fonts: ['Inter'], cdn: ['Google Fonts'], features: ['Responsive','Services','Portfolio','Contact'] },
  { slug: 'virtual-vesak-celebration', name: 'Virtual Vesak Celebration', tagline: 'Immersive cultural celebration with smooth scroll.', category: 'Cultural / Event', type: 'React/Vite/TS', accent: '#f59e0b', fonts: ['Inter'], cdn: ['Google Fonts'], features: ['Lenis smooth-scroll','Sanitized HTML','Responsive'] },
  { slug: 'lumiere-saveur', name: 'Lumière & Saveur', tagline: 'Fine-dining restaurant with gold-accented menus.', category: 'Restaurant', type: 'React/Vite/TS', accent: '#d4af37', fonts: ['Playfair Display','Lato'], cdn: ['Google Fonts'], features: ['Responsive','Menu','Chefs','Reservation'] },
  { slug: 'lumiere-grand-hotel', name: 'Lumière Grand Hotel', tagline: '5-star luxury hotel with timeless typography.', category: 'Hotel', type: 'React/Vite/TS', accent: '#b08d22', fonts: ['Cormorant Garamond','Montserrat'], cdn: ['Google Fonts'], features: ['Responsive','Rooms','Booking','Experiences'] },
  { slug: 'digitalcraft-solutions', name: 'DigitalCraft Solutions', tagline: 'Agency landing page (vanilla HTML/CSS/JS).', category: 'Agency', type: 'Static HTML', accent: '#2563eb', fonts: ['Inter','JetBrains Mono'], cdn: ['Cloudflare cdnjs (Font Awesome)','Google Fonts'], features: ['Responsive','SCSS','Accessibility','JSON-LD'], staticStack: ['HTML5','CSS3','JavaScript','SCSS','Font Awesome 6'] },
  { slug: 'personal-portfolio-v2', name: 'Personal Portfolio v2', tagline: 'Multi-page developer portfolio with SCSS.', category: 'Portfolio', type: 'Static HTML', accent: '#14b8a6', fonts: ['Poppins','Roboto Mono'], cdn: ['Cloudflare cdnjs (Font Awesome)','Google Fonts'], features: ['Responsive','SCSS','Multi-page','Favicons'], staticStack: ['HTML5','CSS3','JavaScript','SCSS','Font Awesome 6'] },
  { slug: 'software-project-report', name: 'Software Project Report', tagline: 'Documentation/report template with a Splide slider.', category: 'Documentation', type: 'Static HTML', accent: '#475569', fonts: ['Inter'], cdn: ['Cloudflare cdnjs (Font Awesome, Splide)','Google Fonts'], features: ['Responsive','SCSS','Slider','Print-friendly'], staticStack: ['HTML5','CSS3','JavaScript','SCSS','Font Awesome 6','Splide 4'] },
];

// Map a dependency name to a friendly tech-stack label.
const LIB_LABEL = {
  react: 'React', 'react-dom': 'ReactDOM', vite: 'Vite',
  typescript: 'TypeScript', tailwindcss: 'Tailwind CSS', '@tailwindcss/vite': 'Tailwind CSS v4',
  'framer-motion': 'Framer Motion', motion: 'Motion', 'lucide-react': 'Lucide Icons',
  '@google/genai': 'Google GenAI', '@studio-freight/lenis': 'Lenis', dompurify: 'DOMPurify',
  clsx: 'clsx', 'tailwind-merge': 'tailwind-merge', '@vitejs/plugin-react': '@vitejs/plugin-react',
  '@types/node': '@types/node', '@types/react': '@types/react', '@types/react-dom': '@types/react-dom',
  eslint: 'ESLint', '@eslint/js': 'ESLint', 'typescript-eslint': 'typescript-eslint',
  'eslint-plugin-react-hooks': 'eslint-plugin-react-hooks', 'eslint-plugin-react-refresh': 'eslint-plugin-react-refresh',
  globals: 'globals', autoprefixer: 'Autoprefixer', postcss: 'PostCSS', esbuild: 'esbuild', tsx: 'tsx',
};

// Libs worth surfacing on the card (skip dev-only types/eslint internals from the *headline* list).
const HEADLINE = new Set(['React','ReactDOM','Vite','TypeScript','Tailwind CSS','Tailwind CSS v4','Framer Motion','Motion','Lucide Icons','Lenis','DOMPurify','clsx','tailwind-merge','Google GenAI']);

function readPkg(slug) {
  const candidates = [join(ROOT, 'sources', slug, 'package.json'), join(ROOT, 'projects', slug, 'package.json')];
  for (const p of candidates) { if (existsSync(p)) return JSON.parse(readFileSync(p, 'utf8')); }
  return null;
}

const out = [];
for (const m of META) {
  const entry = { ...m, path: `projects/${m.slug}/`, sourcePath: null, stack: [], stackAll: [] };
  const pkg = readPkg(m.slug);
  if (pkg) {
    entry.sourcePath = `sources/${m.slug}/`;
    const all = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
    const labels = [];
    for (const dep of Object.keys(all)) {
      const label = LIB_LABEL[dep];
      if (label) labels.push({ label, version: all[dep] });
    }
    // de-dup Tailwind CSS v4 vs Tailwind CSS (prefer the v4 label)
    const seen = new Set(); const dedup = [];
    for (const l of labels) {
      if (seen.has(l.label)) continue;
      if (l.label === 'Tailwind CSS' && seen.has('Tailwind CSS v4')) continue;
      if (l.label === 'Tailwind CSS v4') { seen.add('Tailwind CSS v4'); seen.add('Tailwind CSS'); }
      else seen.add(l.label);
      dedup.push(l);
    }
    entry.stackAll = dedup;
    // If both present, drop the generic "Tailwind CSS" in favour of "Tailwind CSS v4".
    const hasV4 = dedup.some((l) => l.label === 'Tailwind CSS v4');
    entry.stack = dedup
      .filter((l) => HEADLINE.has(l.label.replace(/ v4$/, '')))
      .filter((l) => !(hasV4 && l.label === 'Tailwind CSS'));
  } else if (m.staticStack) {
    entry.stackAll = m.staticStack.map((label) => ({ label, version: '' }));
    entry.stack = entry.stackAll;
  }
  out.push(entry);
}

writeFileSync(join(ROOT, 'assets', 'projects.json'), JSON.stringify(out, null, 2));
// Also emit a JS data file so the showcase works from file:// as well as over http(s).
writeFileSync(join(ROOT, 'assets', 'js', 'projects.data.js'),
  `// Auto-generated from scripts/manifest.mjs — do not edit by hand.\nwindow.__PROJECTS__ = ${JSON.stringify(out, null, 2)};\n`);
console.log(`Wrote assets/projects.json + assets/js/projects.data.js with ${out.length} projects.`);
for (const e of out) console.log(`  - ${e.slug} [${e.type}] stack:${e.stack.map(s=>s.label).join('+') || 'n/a'} fonts:${e.fonts.join('+')}`);
