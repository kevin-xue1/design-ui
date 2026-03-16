import fs
import os
import glob

def replace_hardcoded_text(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Replacements mapping
    replacements = {
        'text-[16px]': 'text-[var(--text-body1)]',
        'text-[14px]': 'text-[var(--text-body2)]',
        'text-[12px]': 'text-[var(--text-caption1)]',
        'text-[10px]': 'text-[var(--text-caption3)]',
        'bg-[#2E5BF1]': 'bg-[var(--ds-secondary)]',
        'text-[#2E5BF1]': 'text-[var(--ds-secondary)]',
        'bg-[#F7931A]': 'bg-[var(--ds-highlight)]'
    }
    
    new_content = content
    for old, new in replacements.items():
        new_content = new_content.replace(old, new)
        
    if new_content != content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {filepath}")

for filepath in glob.glob('src/app/**/*.tsx', recursive=True):
    replace_hardcoded_text(filepath)
