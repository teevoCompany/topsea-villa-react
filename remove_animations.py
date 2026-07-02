import os
import re

components_dir = r"c:\Users\Cliffert\fcm-villa\topsea-villa-react\src\components"
css_file = r"c:\Users\Cliffert\fcm-villa\topsea-villa-react\src\index.css"

patterns_to_remove = [
    r'\btransition-colors\b',
    r'\btransition-transform\b',
    r'\btransition-all\b',
    r'\btransition-opacity\b',
    r'\btransition\b',
    r'\bduration-\d+\b',
    r'\bhover:scale-\d+\b',
    r'\bgroup-hover:scale-\d+\b',
    r'\bhover:-translate-y-[\d.]+\b',
    r'\bping-slow\b',
    r'\bmap-pin\b'
]

# Process TSX files
for filename in os.listdir(components_dir):
    if filename.endswith(".tsx"):
        filepath = os.path.join(components_dir, filename)
        with open(filepath, "r", encoding="utf-8") as f:
            content = f.read()
        
        for pattern in patterns_to_remove:
            content = re.sub(pattern, "", content)
        
        # Clean up extra spaces inside class names
        content = re.sub(r' +', ' ', content)
        content = content.replace('className=" ', 'className="')
        content = content.replace(' " ', '"')
        
        with open(filepath, "w", encoding="utf-8") as f:
            f.write(content)

# Process CSS file
with open(css_file, "r", encoding="utf-8") as f:
    css_content = f.read()

# Remove ping-slow and map-pin animations from CSS
css_content = re.sub(r'/\* ── Ping pulse dot ─────────────────────── \*/[\s\S]*?}\n\n', '', css_content)
css_content = re.sub(r'/\* ── Map pin pulse ──────────────────────── \*/[\s\S]*?}\n', '', css_content)

with open(css_file, "w", encoding="utf-8") as f:
    f.write(css_content)

print("Scrubbed all animation classes!")
