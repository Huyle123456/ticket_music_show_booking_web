#!/bin/bash
# SCSS Compilation Script for SOUNDWAVE 2026
# This script compiles style.scss to style.css

echo "🎨 Starting SCSS Compilation..."

# Check if sass is installed
if ! command -v sass &> /dev/null; then
    echo "❌ Sass is not installed."
    echo ""
    echo "Install Sass with one of these commands:"
    echo "  - npm install -g sass"
    echo "  - brew install sass/sass/sass (macOS)"
    echo "  - choco install sass (Windows)"
    exit 1
fi

# Compile SCSS to CSS
sass style.scss style.css

if [ $? -eq 0 ]; then
    echo "✅ Compilation successful!"
    echo "📄 style.css has been updated"
    echo ""
    echo "📊 File sizes:"
    ls -lh style.scss style.css | awk '{print "   " $9 " (" $5 ")"}'
else
    echo "❌ Compilation failed!"
    exit 1
fi

# Optional: Create minified version
echo ""
echo "🗜️  Creating minified version..."
sass --style=compressed style.scss style.min.css

if [ $? -eq 0 ]; then
    echo "✅ Minified CSS created: style.min.css"
    echo ""
    echo "📊 File sizes comparison:"
    ls -lh style.css style.min.css | awk '{print "   " $9 " (" $5 ")"}'
    echo ""
    echo "💡 Tip: Use style.min.css for production to save bandwidth"
else
    echo "⚠️  Minification skipped"
fi

echo ""
echo "🚀 Done! Your website is ready to use."
