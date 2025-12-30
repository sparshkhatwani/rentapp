# Background Image Setup

## How to Add Your Background Image

1. **Add your background image** to the `public` directory (e.g., `public/hero-bg.jpg`)

2. **Update the CSS** in `app/globals.css`:
   
   Find the `.hero-bg-image` class (around line 278) and uncomment/add:
   ```css
   .hero-bg-image {
     background-image: url('/hero-bg.jpg');
   }
   ```

3. **Image Recommendations**:
   - **Format**: JPG, PNG, or WebP
   - **Dimensions**: At least 1920x1080px (Full HD) for best quality
   - **File size**: Optimize to under 500KB for fast loading
   - **Subject**: Modern apartment/house interior or exterior
   - **Style**: Professional, well-lit, inviting atmosphere

4. **Current Setup**:
   - The hero section has a dark gradient background as fallback
   - The dark overlay (50% black) is already applied for text readability
   - All positioning and sizing is ready - just add your image!

## Example

If you place your image at `public/rental-hero.jpg`:

```css
.hero-bg-image {
  background-image: url('/rental-hero.jpg');
}
```

That's it! The image will automatically display with proper sizing and overlay.
