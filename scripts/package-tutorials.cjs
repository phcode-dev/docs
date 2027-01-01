const fs = require('node:fs');
const path = require('node:path');
const {zipSync} = require('fflate');

const TUTORIALS = path.join(__dirname, '../static/tutorials');
const PROJECTS = ['first-website', 'bootstrap-starter', 'image-text-layout', 'pdf-menu-preview', 'compare-css', 'cafe-hours', 'center-buttons', 'link-css', 'link-js', 'scoreboard', 'arrow-button', 'lake-session', 'night-market', 'trail-notes', 'python-tabs', 'Practice'];

function filesIn(folder, relative = '') {
  const files = {};
  for (const entry of fs.readdirSync(path.join(folder, relative), {withFileTypes: true})) {
    const name = relative ? `${relative}/${entry.name}` : entry.name;
    if (entry.isDirectory()) Object.assign(files, filesIn(folder, name));
    else if (entry.isFile()) files[name] = fs.readFileSync(path.join(folder, name));
  }
  return files;
}

function projectFiles(project) {
  // Only the download should contain an intentionally invalid Python program.
  if (project === 'python-tabs') {
    return {'hello.py': fs.readFileSync(path.join(TUTORIALS, project, 'hello.py.txt'))};
  }
  // Start the copy exercise with the original photo outside the website.
  if (project === 'Practice') {
    return {
      'photo.jpg': fs.readFileSync(path.join(TUTORIALS, 'photo.jpg')),
      ...filesIn(TUTORIALS, 'first-website'),
    };
  }
  return filesIn(path.join(TUTORIALS, project));
}

function packageTutorials() {
  for (const project of PROJECTS) {
    const files = projectFiles(project);
    const entries = Object.fromEntries(Object.keys(files).sort().map(name => [`${project}/${name}`, files[name]]));
    // Stable entry order and metadata keep repeat builds byte-for-byte identical.
    const archive = zipSync(entries, {
      level: 6,
      mtime: new Date(2026, 0, 1, 0, 0, 0),
      os: 3,
      attrs: (0o100644 << 16) >>> 0,
    });
    fs.writeFileSync(path.join(TUTORIALS, `${project}.zip`), archive);
    console.log(`Created tutorials/${project}.zip`);
  }
}

if (require.main === module) packageTutorials();

module.exports = {TUTORIALS, PROJECTS, projectFiles};
