with open(r'D:\STARTUP PROJECTS\Alchemetryx\UK Lead Gen\landing-page.html', 'r') as f:
    content = f.read()

import re

# Get all h2 elements
h2_pattern = re.compile(r'<h2[^>]*>(.*?)</h2>', re.DOTALL)
h2_matches = list(h2_pattern.finditer(content))

print('=== All H2 headings ===')
for m in h2_matches:
    text = m.group(1).strip()
    pos = m.start()
    if text:
        print(f'  H2 at pos {pos}: "{text}"')

print()
# Get all section divs with id
section_divs = re.finditer(r'<section[^>]*id=[\"\']([^\"\']+)[\"\'][^>]*>', content, re.IGNORECASE))
print('=== All section divs with id ===')
for m in section_divs:
    id_val = m.group(1)
    start = m.start()
    print(f'  <section id="{id_val}"> at pos {start}')

print()
# Get all section divs
all_sections = re.finditer(r'<section[^>]*>', content, re.IGNORECASE))
print('=== All section divs ===')
# This line has a syntax error - missing closing paren for finditer
# Let me just print the first few
count = 0
for m in re.finditer(r'<section[^>]*>', content, re.IGNORECASE)):
    start = m.start()
    tag = m.group(0)[:100]
    count += 1
    if count <= 15:
        print(f'  <section> at pos {start}: {tag}')