import fs from 'fs';
import path from 'path';

const srcDir = 'n:/portfolio/src';

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.jsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      const originalContent = content;
      
      // Fix imports
      const importRegex = /import\s+\{([^}]+)\}\s+from\s+['"]lucide-react['"]/g;
      
      content = content.replace(importRegex, (match, importsStr) => {
        let imports = importsStr.split(',').map(s => s.trim()).filter(s => s);
        
        const reactIcons = [];
        const lucideIcons = [];
        
        for (const imp of imports) {
          if (imp === 'Github') {
            reactIcons.push('FaGithub as Github');
          } else if (imp === 'Linkedin') {
            reactIcons.push('FaLinkedin as Linkedin');
          } else if (imp === 'Instagram') {
            reactIcons.push('FaInstagram as Instagram');
          } else {
            lucideIcons.push(imp);
          }
        }
        
        let newImports = '';
        if (reactIcons.length > 0) {
          newImports += `import { ${reactIcons.join(', ')} } from 'react-icons/fa';\n`;
        }
        if (lucideIcons.length > 0) {
          newImports += `import { ${lucideIcons.join(', ')} } from 'lucide-react';`;
        }
        
        return newImports.trim();
      });

      if (content !== originalContent) {
        fs.writeFileSync(fullPath, content);
      }
    }
  }
}

processDirectory(srcDir);
console.log('Fixed react-icons!');
