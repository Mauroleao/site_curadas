const fs = require('fs').promises;
const path = require('path');

const PARTIALS_DIR = path.join(__dirname, 'partials');
const SRC_DIR = path.join(__dirname, 'src_templates');
const OUT_DIR = path.join(__dirname, 'dist');

async function ensureOut() {
  try {
    await fs.mkdir(OUT_DIR, { recursive: true });
  } catch (e) {
    console.error('Erro criando dist:', e);
  }
}

async function readPartials() {
  const files = await fs.readdir(PARTIALS_DIR);
  const partials = {};
  for (const f of files) {
    const key = f;
    const content = await fs.readFile(path.join(PARTIALS_DIR, f), 'utf8');
    partials[key] = content;
  }
  return partials;
}

async function build() {
  await ensureOut();
  const partials = await readPartials();
  const templates = await fs.readdir(SRC_DIR);

  for (const t of templates) {
    if (!t.endsWith('.html')) continue;
    const src = await fs.readFile(path.join(SRC_DIR, t), 'utf8');
    let out = src.replace(/@@include header@@/g, partials['header.html'] || '')
                 .replace(/@@include footer@@/g, partials['footer.html'] || '');

    await fs.writeFile(path.join(OUT_DIR, t), out, 'utf8');
    console.log('Generated', t);
  }

  // copy style.css and images folder to dist
  try {
    await fs.copyFile(path.join(__dirname, 'style.css'), path.join(OUT_DIR, 'style.css'));
  } catch (e) {
    console.warn('style.css not copied:', e.message);
  }

  // copy images directory recursively if exists
  const imagesSrc = path.join(__dirname, 'images');
  const imagesDst = path.join(OUT_DIR, 'images');
  try {
    await copyDir(imagesSrc, imagesDst);
  } catch (e) {
    console.warn('images not copied:', e.message);
  }

  console.log('Build finished. Output in', OUT_DIR);
}

async function copyDir(src, dest) {
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      await copyDir(srcPath, destPath);
    } else if (entry.isFile()) {
      await fs.copyFile(srcPath, destPath);
    }
  }
}

build().catch(err => {
  console.error('Build error:', err);
  process.exit(1);
});
