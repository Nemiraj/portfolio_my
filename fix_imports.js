import fs from 'fs';
import path from 'path';

const srcDir = 'n:/portfolio/src';

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.jsx') || fullPath.endsWith('.js')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      const originalContent = content;
      
      // 1. Fix lucide-react import statements
      const importRegex = /import\s+\{([^}]+)\}\s+from\s+['"]lucide-react['"]/g;
      
      content = content.replace(importRegex, (match, importsStr) => {
        const imports = importsStr.split(',').map(s => s.trim());
        const fixedImports = imports.map(imp => {
          if (imp === 'github') return 'Github';
          if (imp === 'linkedin') return 'Linkedin';
          if (imp === 'mail') return 'Mail';
          if (imp === 'instagram') return 'Instagram';
          if (imp === 'download') return 'Download';
          if (imp === 'arrowRight') return 'ArrowRight';
          if (imp === 'calendar') return 'Calendar';
          if (imp === 'code') return 'Code';
          if (imp === 'database') return 'Database';
          if (imp === 'globe') return 'Globe';
          if (imp === 'zap') return 'Zap';
          if (imp === 'users') return 'Users';
          if (imp === 'phone') return 'Phone';
          if (imp === 'mapPin') return 'MapPin';
          if (imp === 'send') return 'Send';
          if (imp === 'messageCircle') return 'MessageCircle';
          if (imp === 'loader2') return 'Loader2';
          if (imp === 'arrowUp') return 'ArrowUp';
          if (imp === 'menu') return 'Menu';
          if (imp === 'x') return 'X';
          if (imp === 'star') return 'Star';
          if (imp === 'gitFork') return 'GitFork';
          if (imp === 'eye') return 'Eye';
          if (imp === 'search') return 'Search';
          if (imp === 'layout') return 'Layout';
          if (imp === 'bugCheck') return 'Bug';
          if (imp === 'rocket') return 'Rocket';
          if (imp === 'headset') return 'Headset';
          if (imp === 'externalLink') return 'ExternalLink';
          if (imp === 'fileText') return 'FileText';
          return capitalize(imp);
        });
        return `import { ${fixedImports.join(', ')} } from 'lucide-react'`;
      });
      
      const mappings = {
        github: 'Github',
        linkedin: 'Linkedin',
        mail: 'Mail',
        instagram: 'Instagram',
        download: 'Download',
        arrowRight: 'ArrowRight',
        calendar: 'Calendar',
        code: 'Code',
        database: 'Database',
        globe: 'Globe',
        zap: 'Zap',
        users: 'Users',
        phone: 'Phone',
        mapPin: 'MapPin',
        send: 'Send',
        messageCircle: 'MessageCircle',
        loader2: 'Loader2',
        arrowUp: 'ArrowUp',
        menu: 'Menu',
        x: 'X',
        star: 'Star',
        gitFork: 'GitFork',
        eye: 'Eye',
        search: 'Search',
        layout: 'Layout',
        bugCheck: 'Bug',
        rocket: 'Rocket',
        headset: 'Headset',
        externalLink: 'ExternalLink',
        fileText: 'FileText'
      };
      
      // Fix usages (e.g., Icon === github ? ... or icon={github})
      // A more targeted approach: Only replace words that are not inside quotes
      for (const [lower, upper] of Object.entries(mappings)) {
         // This is a naive replace but we avoid replacing inside string quotes by reverting it
         content = content.replace(new RegExp(`\\b${lower}\\b`, 'g'), upper);
         // revert string usages like 'github', "github", `github`
         content = content.replace(new RegExp(`"${upper}"`, 'g'), `"${lower}"`);
         content = content.replace(new RegExp(`'${upper}'`, 'g'), `'${lower}'`);
         content = content.replace(new RegExp(`\`${upper}\``, 'g'), `\`${lower}\``);
         // revert object keys like icon: 'github' => icon: 'github' (handled by strings)
         // revert github.com etc.
         content = content.replace(new RegExp(`${upper}\\.com`, 'g'), `${lower}.com`);
      }

      if (content !== originalContent) {
        fs.writeFileSync(fullPath, content);
      }
    }
  }
}

processDirectory(srcDir);
console.log('Fixed imports!');
