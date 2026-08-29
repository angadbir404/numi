import os
import glob

V1_DIR = r"c:\Users\ACER\Downloads\NUMI\v1"

FS_BUTTON_HTML = '''            <button class="action-btn" id="fsBtn" title="Full Screen View" onclick="toggleFullScreen(this, event)">
                <svg class="fs-icon-expand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path></svg>
                <svg class="fs-icon-shrink" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:none;"><path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"></path></svg>
            </button>'''

FS_CSS = '''
        /* Fullscreen Preview Support */
        .preview-wrapper.fullscreen {
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            width: 100vw !important;
            height: 100vh !important;
            z-index: 999999 !important;
            border-radius: 0 !important;
            margin: 0 !important;
            max-width: none !important;
            max-height: none !important;
            box-sizing: border-box !important;
        }
'''

FS_JS = '''
        function toggleFullScreen(btn, event) {
            if (event) event.stopPropagation();
            const wrapper = (btn ? btn.closest('.preview-wrapper') : null) || document.getElementById('previewWrapper') || document.querySelector('.preview-wrapper') || document.documentElement;
            if (!wrapper) return;

            wrapper.classList.toggle('fullscreen');
            const isFS = wrapper.classList.contains('fullscreen');
            
            const fsBtns = btn ? [btn] : document.querySelectorAll('#fsBtn, .action-btn[title*="Screen"], .action-btn[title*="Fullscreen"]');
            fsBtns.forEach(b => {
                b.title = isFS ? "Exit Fullscreen" : "Full Screen View";
                const expandIcon = b.querySelector('.fs-icon-expand');
                const shrinkIcon = b.querySelector('.fs-icon-shrink');
                if (expandIcon && shrinkIcon) {
                    expandIcon.style.display = isFS ? 'none' : 'block';
                    shrinkIcon.style.display = isFS ? 'block' : 'none';
                }
            });

            if (isFS) {
                if (!document.fullscreenElement && wrapper.requestFullscreen) {
                    wrapper.requestFullscreen().catch(() => {});
                }
            } else {
                if (document.fullscreenElement && document.exitFullscreen) {
                    document.exitFullscreen().catch(() => {});
                }
            }
        }

        document.addEventListener('fullscreenchange', () => {
            const wrapper = document.querySelector('.preview-wrapper.fullscreen');
            if (!document.fullscreenElement && wrapper) {
                wrapper.classList.remove('fullscreen');
                document.querySelectorAll('#fsBtn, .action-btn[title*="Screen"], .action-btn[title*="Fullscreen"]').forEach(b => {
                    b.title = 'Full Screen View';
                    const expandIcon = b.querySelector('.fs-icon-expand');
                    const shrinkIcon = b.querySelector('.fs-icon-shrink');
                    if (expandIcon && shrinkIcon) {
                        expandIcon.style.display = 'block';
                        shrinkIcon.style.display = 'none';
                    }
                });
            }
        });
'''

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Skip if button is already added
    if 'id="fsBtn"' in content or 'toggleFullScreen' in content:
        print(f"Skipping {os.path.basename(filepath)}: already has full screen button.")
        return False

    # 1. Insert button into <div class="actions">
    if '<div class="actions">' in content:
        actions_idx = content.find('<div class="actions">')
        div_close_idx = content.find('</div>', actions_idx)
        if div_close_idx != -1:
            content = content[:div_close_idx] + FS_BUTTON_HTML + '\n        ' + content[div_close_idx:]
    else:
        print(f"Warning: <div class=\"actions\"> not found in {os.path.basename(filepath)}")

    # 2. Insert CSS before </style>
    style_close_idx = content.rfind('</style>')
    if style_close_idx != -1:
        content = content[:style_close_idx] + FS_CSS + content[style_close_idx:]

    # 3. Insert JS before </script>
    script_close_idx = content.rfind('</script>')
    if script_close_idx != -1:
        content = content[:script_close_idx] + FS_JS + content[script_close_idx:]

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

    print(f"Processed {os.path.basename(filepath)}")
    return True

def main():
    files = glob.glob(os.path.join(V1_DIR, "*.html"))
    print(f"Found {len(files)} files in {V1_DIR}")
    count = 0
    for f in files:
        if process_file(f):
            count += 1
    print(f"Finished processing {count} files.")

if __name__ == '__main__':
    main()
