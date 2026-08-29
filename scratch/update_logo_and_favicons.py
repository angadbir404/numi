import os
import glob

ROOT_DIR = r"c:\Users\ACER\Downloads\NUMI"
V1_DIR = os.path.join(ROOT_DIR, "v1")

FAVICON_TAGS = '<link rel="icon" href="/favicon.png" type="image/png" /><link rel="shortcut icon" href="/favicon.png" /><link rel="apple-touch-icon" href="/favicon.png" />'

def update_index():
    path = os.path.join(ROOT_DIR, "index.html")
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()

    content = content.replace('<img src="/logos/logo.svg" alt="Logo" class="size-6" />', '<img src="/logos/logo.png" alt="Logo" class="size-6 rounded-full object-cover" />')
    content = content.replace('<link rel="icon" href="/favicon.ico" type="image/x-icon" sizes="16x16" />', FAVICON_TAGS)
    
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print("Updated index.html")

def update_components():
    path = os.path.join(ROOT_DIR, "components.html")
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()

    content = content.replace('<link rel="icon" href="/favicon.ico" type="image/x-icon" sizes="16x16" />', FAVICON_TAGS)
    
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print("Updated components.html")

def update_v1_files():
    files = glob.glob(os.path.join(V1_DIR, "*.html"))
    count = 0
    for filepath in files:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()

        if 'rel="icon"' in content:
            continue

        head_idx = content.find('<head>')
        if head_idx != -1:
            content = content[:head_idx + 6] + '\n    ' + FAVICON_TAGS + content[head_idx + 6:]
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
            count += 1
    print(f"Updated {count} files in v1/")

def main():
    update_index()
    update_components()
    update_v1_files()

if __name__ == '__main__':
    main()
