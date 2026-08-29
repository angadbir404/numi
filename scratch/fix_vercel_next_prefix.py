import os
import glob
import shutil

ROOT_DIR = r"c:\Users\ACER\Downloads\NUMI"
OLD_NEXT = os.path.join(ROOT_DIR, "_next")
NEW_NEXT = os.path.join(ROOT_DIR, "assets_next")

def rename_dir():
    if os.path.exists(OLD_NEXT):
        if os.path.exists(NEW_NEXT):
            shutil.rmtree(NEW_NEXT)
        os.rename(OLD_NEXT, NEW_NEXT)
        print("Renamed _next to assets_next")

def replace_in_file(filepath):
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()

        if '/_next/' in content or '"static/chunks/' in content:
            new_content = content.replace('/_next/', '/assets_next/')
            new_content = new_content.replace('"static/chunks/', '"/assets_next/static/chunks/')
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(new_content)
            print(f"Updated references in {os.path.relpath(filepath, ROOT_DIR)}")
    except Exception as e:
        print(f"Skipping binary/error file {filepath}: {e}")

def update_all_files():
    # Update index.html, components.html, server.js, vercel.json
    for name in ['index.html', 'components.html', 'server.js', 'DEVOPS.md']:
        path = os.path.join(ROOT_DIR, name)
        if os.path.exists(path):
            replace_in_file(path)

    # Update files in v1/
    for filepath in glob.glob(os.path.join(ROOT_DIR, "v1", "*.html")):
        replace_in_file(filepath)

    # Update files in assets_next/
    for root, dirs, files in os.walk(NEW_NEXT):
        for file in files:
            if file.endswith('.js') or file.endswith('.css') or file.endswith('.html') or file.endswith('.json'):
                replace_in_file(os.path.join(root, file))

def update_vercel_json():
    path = os.path.join(ROOT_DIR, "vercel.json")
    content = '''{
  "cleanUrls": true,
  "trailingSlash": false,
  "rewrites": [
    { "source": "/pricing", "destination": "/index.html" },
    { "source": "/components", "destination": "/components.html" },
    { "source": "/v1/:path*", "destination": "/v1/:path*.html" }
  ]
}
'''
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print("Updated vercel.json with clean rewrites")

def main():
    rename_dir()
    update_all_files()
    update_vercel_json()

if __name__ == '__main__':
    main()
