import glob
import re

files = glob.glob('v1/*.html')
updated = 0

for f in sorted(files):
    with open(f, 'r', encoding='utf-8') as file:
        content = file.read()

    orig = content

    # Remove button elements for fullscreenBtn, fsBtn, or title="Toggle Fullscreen" / title="Fullscreen"
    # Pattern matches <button ... id="(fullscreenBtn|fsBtn)" ...>...</button> or <button ... title="Toggle Fullscreen" ...>...</button>
    content = re.sub(r'<button\s+[^>]*id=["\'](fullscreenBtn|fsBtn)["\'][^>]*>[\s\S]*?</button>', '', content)
    content = re.sub(r'<button\s+[^>]*title=["\'](?:Toggle Fullscreen|Fullscreen)["\'][^>]*>[\s\S]*?</button>', '', content)

    if content != orig:
        with open(f, 'w', encoding='utf-8') as file:
            file.write(content)
        updated += 1
        print(f"Removed fullscreen button from {f}")

print(f"Total files updated: {updated}")
