# Image Setup Guide for SOUNDWAVE 2026

## Required Images

Place the following concert/artist images in this folder:

### Artist Cards (400x400px, ~150KB each in JPEG)

| Filename                     | Artist          | Event               |
| ---------------------------- | --------------- | ------------------- |
| `artist-songtung.jpg`        | Son Tung M-TP   | Day 1 Headliner     |
| `artist-blackpink.jpg`       | BLACKPINK       | Day 2 Headliner     |
| `artist-den.jpg`             | Den Vau         | Day 1 Special Guest |
| `artist-hoang-thuy-linh.jpg` | Hoang Thuy Linh | Day 2 Special Guest |
| `artist-tocs-tien.jpg`       | Tocs Tien       | Day 1 Performer     |
| `artist-jack.jpg`            | Jack - J97      | Day 2 Performer     |

### Social Sharing Image (1200x630px, ~200KB)

| Filename                 | Purpose                                      |
| ------------------------ | -------------------------------------------- |
| `SOUNDWAVE-og-image.jpg` | Open Graph image for Facebook, Twitter, etc. |

## Image Optimization Guide

### For Artist Cards (400x400px)

**Using Command Line (macOS/Linux)**:

```bash
# Install ImageMagick if not already installed
brew install imagemagick

# Resize and compress
convert input.jpg -resize 400x400 -quality 85 artist-name.jpg

# Or compress existing images
jpegoptim --size=150k artist-*.jpg
```

**Using Online Tools**:

1. Visit: https://tinypng.com/
2. Upload your image
3. Download compressed version
4. Rename to match format above

**Using GIMP**:

1. File → Export As
2. Set to JPEG format
3. Scale image to 400x400px
4. Quality: 85 (good balance between quality & size)

### For Social Media Image (1200x630px)

**Recommendations**:

- Include event name/logo
- Feature one hero artist
- Use brand colors (#a855f7, #ec4899)
- Text should be readable on small previews

**Template Elements**:

- Background: Use gradient from brand colors
- Artist image: Overlay on top
- Text: "SOUNDWAVE 2026" + "August 15-16, Hanoi"
- Size: Exactly 1200x630px

## Finding Concert Images

### Free Resources

- **Unsplash**: https://unsplash.com (search "concert", "stage", "musician")
- **Pexels**: https://www.pexels.com (search "music festival")
- **Pixabay**: https://pixabay.com (free images)

### Stock Photo Sites

- **Shutterstock**: https://www.shutterstock.com
- **Getty Images**: https://www.gettyimages.com
- **iStock**: https://www.istockphoto.com

### For Actual Artists

Search Instagram, YouTube channels, or official websites for:

- Official artist headshots
- Concert performance photos
- Album artwork styled images

## Image Optimization Checklist

✅ **Before uploading**:

- [ ] Dimensions correct (400x400 or 1200x630)
- [ ] File size under 200KB for artist cards, 300KB for social
- [ ] Format: JPEG (recommended) or WebP
- [ ] Quality is sharp and clear
- [ ] Filename matches the required names exactly
- [ ] No watermarks or undesired elements

✅ **Verification**:

- [ ] Place image in `/images/` folder
- [ ] Filename matches HTML src attributes
- [ ] Website loads without broken images
- [ ] Images display correctly on mobile and desktop

## WebP Format (Optional but Recommended)

For even better performance, create WebP versions:

```bash
# Using cwebp tool
brew install webp
cwebp artist-name.jpg -o artist-name.webp

# Update HTML to use WebP with JPEG fallback
<picture>
    <source srcset="images/artist-name.webp" type="image/webp">
    <img src="images/artist-name.jpg" alt="Artist Name">
</picture>
```

## File Structure

```
images/
├── artist-songtung.jpg
├── artist-blackpink.jpg
├── artist-den.jpg
├── artist-hoang-thuy-linh.jpg
├── artist-tocs-tien.jpg
├── artist-jack.jpg
└── SOUNDWAVE-og-image.jpg
```

## Performance Tips

1. **Use Modern Format**: WebP saves ~25-35% file size
2. **Lazy Loading**: Images already have `loading="lazy"` in HTML
3. **CDN**: For production, upload to CDN like Cloudinary or Imgix
4. **Responsive Images**: Could add srcset for different devices

```html
<!-- Example with responsive images -->
<img
  src="images/artist.jpg"
  srcset="
    images/artist-small.jpg   480w,
    images/artist-medium.jpg  720w,
    images/artist-large.jpg  1080w
  "
  sizes="(max-width: 600px) 100vw, 400px"
  alt="Artist Name"
/>
```

## Testing

After adding images:

1. Open index.html in browser
2. Check that all artist images load
3. Verify no "broken image" icons
4. Test on mobile devices
5. Validate with Google's Rich Results Testing tool

## Removing Placeholder Images

Once you add real images, the HTML automatically displays them (no changes needed to code).

If you want to display gradients temporarily instead:

```html
<!-- Already handled in SCSS with fallback -->
.card-img-photo { background: linear-gradient(135deg, #a855f7, #ec4899); }
```

## Support

If images don't display:

1. Check browser console (F12) for URL errors
2. Verify file names match exactly (case-sensitive on Linux/Mac)
3. Ensure images are in `/images/` folder
4. Check file permissions: `chmod 644 images/*`

Enjoy! 🎵📸
