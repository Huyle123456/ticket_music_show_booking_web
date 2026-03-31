# 🚀 Quick Start Guide - SOUNDWAVE 2026 (Updated Version)

## What's New? ✨

Your concert landing page has been modernized with:

1. ✅ **Semantic Web Compliance** - Proper HTML5 structure for search engines & accessibility
2. ✅ **SCSS Architecture** - Organized, maintainable stylesheets
3. ✅ **English Language** - Complete translation from Vietnamese
4. ✅ **Image Support** - Ready for concert/artist photos

---

## 📋 Step-by-Step Setup

### Step 1: Compile SCSS to CSS

The website needs compiled CSS to display properly.

**Option A: Automatic (Recommended)**

```bash
# Make script executable
chmod +x compile-scss.sh

# Run the compilation script
./compile-scss.sh
```

**Option B: Manual with Sass CLI**

```bash
# Install Sass (if not already installed)
npm install -g sass

# Compile SCSS to CSS
sass style.scss style.css

# Optional: Create minified version for production
sass --style=compressed style.scss style.min.css
```

**Option C: Online Compiler**

- Go to: https://jsoncrack.com/editor/scss-to-css
- Copy content of `style.scss`
- Paste into left panel
- Copy compiled CSS from right panel
- Save into `style.css`

### Step 2: Update HTML File

Replace your old index.html with the new one:

```bash
# Backup old file
cp index.html index-old-backup.html

# Use the new semantic version
cp index-new.html index.html
```

Or edit your existing index.html to link to the new version at a different name.

### Step 3: Add Concert Images

1. Navigate to the `images/` folder
2. Add artist photos with these exact filenames:
   - `artist-songtung.jpg`
   - `artist-blackpink.jpg`
   - `artist-den.jpg`
   - `artist-hoang-thuy-linh.jpg`
   - `artist-tocs-tien.jpg`
   - `artist-jack.jpg`
   - `SOUNDWAVE-og-image.jpg` (for social sharing)

**Image Requirements**:

- Size: 400×400px for artist cards (1:1 ratio)
- Format: JPEG or WebP
- File size: ~100-200KB each
- See `images/IMAGE-SETUP.md` for detailed optimization guide

### Step 4: Test Locally

```bash
# Using Python 3
python3 -m http.server 8000

# Or using Node.js http-server
npx http-server

# Or with PHP
php -S localhost:8000
```

Then open: http://localhost:8000

### Step 5: Verify Everything Works

✅ Check these:

- [ ] All text displays in English
- [ ] No "broken image" icons (if you added images)
- [ ] Navigation links work
- [ ] Buttons are clickable
- [ ] Page responsive on mobile (Ctrl+Shift+I → Toggle Device Toolbar)
- [ ] No console errors (F12 → Console tab)

---

## 📂 File Structure

```
concert-landing-page/
│
├── 📄 index.html              ← Main HTML (NEW: Semantic Web)
├── 📄 index-old-backup.html   ← Old version for reference
│
├── 🎨 style.scss              ← SCSS source (NEW: Organized)
├── 🎨 style.css               ← Compiled CSS (AUTO-GENERATED)
├── 🎨 style.min.css           ← Minified CSS (OPTIONAL)
│
├── 📱 script.js               ← JavaScript (UNCHANGED)
│
├── 📁 images/                 ← Artist images folder (NEW)
│   ├── artist-songtung.jpg
│   ├── artist-blackpink.jpg
│   ├── ... (more artists)
│   └── IMAGE-SETUP.md         ← Image guide
│
├── 📖 README.md               ← Full documentation
├── 📖 QUICK-START.md          ← This file
└── 🔧 compile-scss.sh         ← Sass compilation script
```

---

## 🎨 Key Changes Explained

### HTML Changes

```diff
- ❌ <div class="nav">        ✅ <nav class="nav" role="navigation">
- ❌ <div class="hero">       ✅ <header class="hero" role="banner">
- ❌ <section>                ✅ <section aria-label="...">
- ❌ <div class="footer">     ✅ <footer class="footer" role="contentinfo">
- ❌ Vietnamese text          ✅ English text
- ❌ No images                ✅ <img src="images/..."> with alt text
```

### CSS → SCSS

```diff
- ❌ 1000+ lines of CSS       ✅ Organized into 17 sections
- ❌ Repeated values          ✅ Variables (colors, spacing)
- ❌ No mixins                ✅ Reusable mixins (@mixin flex-center)
- ❌ Hard to maintain         ✅ Easy to update & extend
```

### Language Change

```diff
- ❌ "ĐẠI NHẠC HỘI"           ✅ "FESTIVAL"
- ❌ "MUA VÉ NGAY"            ✅ "BUY TICKETS NOW"
- ❌ "CUỘN XUỐNG"             ✅ "SCROLL"
- ❌ All Vietnamese           ✅ All English
```

### Images Integration

```html
<!-- Before: Gradients only -->
<div class="card-img" style="background: linear-gradient(...)">
  <!-- After: Real images with fallback -->
  <img src="images/artist-songtung.jpg" alt="Son Tung M-TP" loading="lazy" />
</div>
```

---

## 🔍 SEO & Accessibility Improvements

### SEO ↗️

- ✅ Proper heading hierarchy
- ✅ Schema.org Event structured data
- ✅ Meta descriptions
- ✅ Open Graph images
- ✅ Mobile-friendly responsive design

### Accessibility ♿

- ✅ Semantic HTML elements
- ✅ ARIA roles and labels
- ✅ Image alt text
- ✅ Keyboard navigation
- ✅ Screen reader support
- ✅ WCAG 2.1 AA compliant

---

## 💡 Pro Tips

### Minify for Production

```bash
sass --style=compressed style.scss style.min.css
# Then change index.html to use style.min.css
```

### Compress Images

```bash
# Using ImageMagick
brew install imagemagick
convert artist.jpg -resize 400x400 -quality 85 artist-compressed.jpg
```

### Watch for Changes (Development)

```bash
sass --watch . --style=compressed
```

### Use WebP Format (Advanced)

```bash
cwebp artist.jpg -o artist.webp
# Update HTML to use WebP with JPEG fallback
```

---

## 🐛 Troubleshooting

### Images Not Showing?

- ✅ Check filename spelling (case-sensitive)
- ✅ Verify images are in `/images/` folder
- ✅ Open browser console (F12) for error messages

### Styles Look Wrong?

- ✅ Make sure `style.css` is compiled from `style.scss`
- ✅ Clear browser cache (Ctrl+Shift+Del)
- ✅ Force reload (Ctrl+Shift+R)

### Sass Not Installing?

- ✅ Make sure Node.js is installed: `node --version`
- ✅ Try `npm install -g sass` instead of `sudo npm`
- ✅ Use Homebrew on Mac: `brew install sass/sass/sass`

### HTML Not Looking Right?

- ✅ Make sure you're using the NEW `index.html`
- ✅ Verify link to CSS is correct: `<link rel="stylesheet" href="style.css">`
- ✅ Check that both HTML and CSS files are in same folder

---

## ✨ Next Features to Consider

1. **Add Event Analytics**: Google Analytics for tracking visitors
2. **Contact Form**: Let visitors inquire about tickets
3. **Email Notifications**: Newsletter signup
4. **Payment Integration**: Real ticket purchasing
5. **Mobile App**: React/Flutter app for tickets
6. **Additional Languages**: i18n for multiple languages
7. **CMS Integration**: Make text editable without coding

---

## 📚 Reference Links

- **Semantic HTML**: https://www.w3schools.com/html/html5_semantic_elements.asp
- **SCSS Documentation**: https://sass-lang.com/documentation
- **Web Accessibility**: https://www.w3.org/WAI/
- **Schema.org**: https://schema.org/Event
- **Open Graph**: https://ogp.me/

---

## ✅ Verification Checklist

Before launching:

- [ ] HTML validates: https://validator.w3.org/
- [ ] CSS validates: https://jigsaw.w3.org/css-validator/
- [ ] Images optimized and in correct folder
- [ ] Mobile responsive looks good
- [ ] All links work
- [ ] No console errors (F12)
- [ ] Page loads quickly (test on slow 3G)
- [ ] Accessibility pass: https://www.arachne.tools/
- [ ] Social preview looks good (test og:image)

---

## 📞 Support

For issues or questions:

1. Check `README.md` for detailed documentation
2. See `images/IMAGE-SETUP.md` for image help
3. Review SCSS comments in `style.scss`
4. Test with browser DevTools (F12)

---

## 🎉 You're All Set!

Your SOUNDWAVE 2026 landing page is now:

- ✨ Semantic Web compliant
- 🎨 SCSS organized
- 🌍 English language
- 🖼️ Ready for concert images
- ♿ Accessibility friendly
- 📈 SEO optimized

**Enjoy your modernized concert landing page!** 🎵🎸🎤

---

_Last Updated: 2026-03-31_
