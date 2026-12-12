from PIL import Image
import os

# Compress Gemini image
img = Image.open('Gemini_Generated_Image_w7y3vow7y3vow7y3.png')
print(f'Gemini original: {img.size}, {img.format}, {img.mode}')
img_rgb = img.convert('RGB')
img_rgb.save('gemini_compressed.jpg', 'JPEG', quality=85)
jpg_size = os.path.getsize('gemini_compressed.jpg')
png_size = os.path.getsize('gemini_compressed.png')
print(f'JPEG saved: {jpg_size} bytes')
print(f'PNG optimized saved: {png_size} bytes')

# Compress 2026-12-11 image
img2 = Image.open('2026-12-11 23-47-55.png')
print(f'2026-12-11 original: {img2.size}, {img2.format}, {img2.mode}')
img2_rgb = img2.convert('RGB')
img2_rgb.save('tracks_compressed.jpg', 'JPEG', quality=85)
jpg2_size = os.path.getsize('tracks_compressed.jpg')
png2_size = os.path.getsize('tracks_compressed.png')
print(f'JPEG saved: {jpg2_size} bytes')
print(f'PNG optimized saved: {png2_size} bytes')

# Compress logo
img3 = Image.open('logo.png')
print(f'Logo original: {img3.size}, {img3.format}, {img3.mode}')
img3_rgb = img3.convert('RGB')
img3_rgb.save('logo_compressed.jpg', 'JPEG', quality=85)
jpg3_size = os.path.getsize('logo_compressed.jpg')
png3_size = os.path.getsize('logo_compressed.png')
print(f'JPEG saved: {jpg3_size} bytes')
print(f'PNG optimized saved: {png3_size} bytes')

# Also try PNG optimization
img.save('gemini_optimized.png', 'PNG', optimize=True)
print(f'Gemini PNG optimized: {os.path.getsize("gemini_optimized.png")} bytes')

img2.save('tracks_optimized.png', 'PNG', optimize=True)
print(f'2026-12-11 PNG optimized: {os.path.getsize("tracks_optimized.png")} bytes')

img3.save('logo_optimized.png', 'PNG', optimize=True)
print(f'Logo PNG optimized: {os.path.getsize("logo_optimized.png")} bytes')