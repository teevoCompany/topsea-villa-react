import os
from PIL import Image
Image.MAX_IMAGE_PIXELS = None

image_dir = r"c:\Users\Cliffert\fcm-villa\topsea-villa-react\src\assets\images"
max_size = (1920, 1920)

for filename in os.listdir(image_dir):
    if filename.lower().endswith(('.png', '.jpg', '.jpeg')):
        filepath = os.path.join(image_dir, filename)
        
        # Open and process the image
        with Image.open(filepath) as img:
            # Convert to RGB if it's RGBA (for saving as JPEG)
            if img.mode in ("RGBA", "P"):
                img = img.convert("RGB")
            
            # Resize keeping aspect ratio
            img.thumbnail(max_size, Image.Resampling.LANCZOS)
            
            # Save it back as optimized JPEG
            img.save(filepath, "JPEG", optimize=True, quality=80)
            
        print(f"Compressed {filename}")

print("All images compressed successfully.")
