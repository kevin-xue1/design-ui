const fs = require('fs');
const path = require('path');

function replaceHardcodedText(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const filepath = path.join(dir, file);
        if (fs.statSync(filepath).isDirectory()) {
            replaceHardcodedText(filepath);
        } else if (filepath.endsWith('.tsx') || filepath.endsWith('.ts')) {
            let content = fs.readFileSync(filepath, 'utf8');
            const originalContent = content;

            const replacements = {
                'text-[16px]': 'text-[var(--text-body1)]',
                'text-[14px]': 'text-[var(--text-body2)]',
                'text-[12px]': 'text-[var(--text-caption1)]',
                'text-[10px]': 'text-[var(--text-caption3)]',
                'text-[24px]': 'text-[var(--text-headline3)]',
                'text-[20px]': 'text-[var(--text-headline4)]',
                'bg-[#2E5BF1]': 'bg-[var(--ds-secondary)]',
                'text-[#2E5BF1]': 'text-[var(--ds-secondary)]',
                'bg-[#F7931A]': 'bg-[var(--ds-highlight)]'
            };

            for (const [oldStr, newStr] of Object.entries(replacements)) {
                content = content.split(oldStr).join(newStr);
            }

            if (content !== originalContent) {
                fs.writeFileSync(filepath, content, 'utf8');
                console.log(`Updated ${filepath}`);
            }
        }
    }
}

replaceHardcodedText('src/app');
