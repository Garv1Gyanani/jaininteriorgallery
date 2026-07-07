const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src');

const replacements = [
  { regex: /Styler Interior Design Studio/gi, replacement: 'Jain Interior Gallery' },
  { regex: /Styler Interior Design/gi, replacement: 'Jain Interior Gallery' },
  { regex: /Styler Interior/gi, replacement: 'Jain Interior Gallery' },
  { regex: /Styler/gi, replacement: 'Jain Interior Gallery' },
  { regex: /STYLER/gi, replacement: 'JAIN INTERIOR GALLERY' },
  { regex: /INTERIOR DESIGN STUDIO/gi, replacement: 'INVISIBLE GRILLS & FURNITURE' },
  { regex: /hello@stylerinteriors\.com/gi, replacement: 'jaininteriorgallery4@gmail.com' },
  { regex: /stylerinteriorsjaipur@gmail\.com/gi, replacement: 'jaininteriorgallery4@gmail.com' },
  { regex: /919168047444/g, replacement: '919024277018' },
  { regex: /@stylerinteriors_jaipur/gi, replacement: '@jaininteriorgallery4' },
  { regex: /styler-hero/gi, replacement: 'jain-hero' },
  { regex: /styler-/gi, replacement: 'jain-' }
];

function walkSync(currentDirPath, callback) {
    fs.readdirSync(currentDirPath).forEach(function (name) {
        var filePath = path.join(currentDirPath, name);
        var stat = fs.statSync(filePath);
        if (stat.isFile()) {
            callback(filePath, stat);
        } else if (stat.isDirectory()) {
            walkSync(filePath, callback);
        }
    });
}

walkSync(dir, function(filePath) {
    if (filePath.endsWith('.jsx') || filePath.endsWith('.css') || filePath.endsWith('.js') || filePath.endsWith('.html')) {
        let content = fs.readFileSync(filePath, 'utf8');
        let originalContent = content;
        for (let r of replacements) {
            content = content.replace(r.regex, r.replacement);
        }
        if (content !== originalContent) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`Updated ${filePath}`);
        }
    }
});
