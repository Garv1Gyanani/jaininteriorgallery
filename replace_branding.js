const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src');

const replacements = [
  { regex: /Styler Interior Design Studio/g, replacement: 'Jain Interior Gallery' },
  { regex: /Styler Interior Design/g, replacement: 'Jain Interior Gallery' },
  { regex: /Styler Interior/g, replacement: 'Jain Interior Gallery' },
  { regex: /Styler/g, replacement: 'Jain Interior Gallery' },
  { regex: /styler/g, replacement: 'jaininteriorgallery' },
  { regex: /STYLER/g, replacement: 'JAIN INTERIOR GALLERY' },
  { regex: /INTERIOR DESIGN STUDIO/g, replacement: 'INVISIBLE GRILLS & FURNITURE' },
  { regex: /Interior Design Studio/g, replacement: 'Interior Gallery' },
  { regex: /hello@stylerinteriors\.com/g, replacement: 'jaininteriorgallery4@gmail.com' },
  { regex: /stylerinteriorsjaipur@gmail\.com/g, replacement: 'jaininteriorgallery4@gmail.com' },
  { regex: /919168047444/g, replacement: '919024277018' },
  { regex: /@stylerinteriors_jaipur/g, replacement: '@jaininteriorgallery4' },
  { regex: /Kalwar Road, Jaipur/g, replacement: 'Kalwar Rd, Jagdamba Nagar, Pratik Nagar, Jhotwara, Jaipur, Rajasthan 302012' }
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
