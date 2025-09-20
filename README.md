# AI Image Prompting Presentation

## Overview
Interactive presentation slides for YouTube video about AI image prompting with Google's Nano Banana.

## Features
- **Keyboard Navigation**: Use arrow keys to navigate
- **Visual Indicators**: Navigation controls shown in top-right (avoiding camera area)
- **Chapter Progress**: Minimal chapter indicators on center-left
- **High Contrast**: Easy to distinguish foreground/background
- **Minimal Text**: Designed for annotation overlay
- **Whimsical Design**: Subtle, playful aesthetic

## Controls
- **→ / ↓ / Space**: Next slide
- **← / ↑**: Previous slide
- **1-9**: Jump to slide number
- **Home**: First slide
- **End**: Last slide
- **Esc**: Toggle fullscreen
- **?**: Show help

## Adding Images
Place your example images in an `examples/` folder:
- `examples/real-estate-input.jpg`
- `examples/real-estate-modern.jpg`
- `examples/real-estate-classic.jpg`
- `examples/real-estate-minimal.jpg`
- `examples/linkedin-tech.jpg`
- `examples/linkedin-creative.jpg`
- `examples/linkedin-professional.jpg`

## Usage
1. Open `index.html` in a web browser
2. Press **Esc** for fullscreen mode
3. Use arrow keys to navigate
4. Your camera should be positioned in bottom-right
5. Draw annotations over the slides as needed

## Customization
- Edit `styles.css` to adjust colors/fonts
- Modify slide content in `index.html`
- Add new slides following the existing pattern

## Slide Structure
```html
<div class="slide" data-slide="[number]" data-chapter="[chapter]">
    <div class="slide-content">
        <!-- Your content here -->
    </div>
</div>
```

## Chapters
1. **Hook** - Opening and attention grabber
2. **Why AI** - Business applications
3. **Secret** - The prompting technique
4. **Examples** - Real-world demonstrations
5. **Recap** - Summary and conclusion