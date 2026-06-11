# Neat Construction - Multi-Page Website

A professional, responsive multi-page website for Neat Construction built with pure HTML, CSS, and JavaScript.

## Features

### Pages
- **Home** - Hero carousel with auto-rotating slides, statistics, and featured products
- **About Us** - Company story and core values
- **Products** - Filterable product catalog with WhatsApp purchase integration
- **Gallery** - Image gallery showcasing products and projects
- **Projects** - Showcase of completed and ongoing construction projects
- **Pricing** - Pricing information with sample image
- **Get In Touch** - Contact form and business information with social media links

### Design Features
- **Color Scheme**: Royal Navy Blue (#001f3f) and White with Light Orange (#ff9f43) accents
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop
- **Mobile Menu**: Hamburger menu with background image for mobile devices
- **Hero Carousel**: Auto-rotating image carousel with manual navigation
- **Product Filtering**: Filter products by category
- **WhatsApp Integration**: Direct WhatsApp purchase buttons on products
- **Social Media Links**: Professional social media icons throughout the site

## File Structure

```
neat_construction_simple/
├── index.html           # Main HTML file with all pages
├── styles.css           # Complete CSS styling
├── script.js            # JavaScript functionality
├── data.json            # Product data
├── README.md            # This file
├── logo.png             # Company logo
├── pricing-sample.webp  # Sample pricing image
└── [images]             # Product and gallery images
```

## How to Use

### Local Development
1. Extract the project files to your computer
2. Open `index.html` in your web browser
3. Navigate through pages using the menu

### Hosting
1. Upload all files to your web hosting server
2. Ensure all image files are in the same directory as `index.html`
3. Access the website via your domain

## Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #001f3f;      /* Navy Blue */
    --secondary-color: #ff9f43;    /* Light Orange */
    --light-color: #ffffff;        /* White */
    --dark-color: #001f3f;         /* Dark Navy */
}
```

### Products
Edit the `productsData` array in `script.js` to add/modify products:
```javascript
{
    id: 1,
    name: 'Product Name',
    category: 'category-name',
    image: 'image.jpeg',
    description: 'Product description',
    specs: ['Spec 1', 'Spec 2', 'Spec 3']
}
```

### Contact Information
Update the contact details in `index.html`:
- Phone number: `+254738999923`
- Email: `info@neatconstruction.com`
- Location: `Nairobi, Kenya`

### Social Media Links
Update social media URLs in the footer and contact section:
- Facebook: `https://facebook.com`
- Twitter: `https://twitter.com`
- Instagram: `https://instagram.com`
- LinkedIn: `https://linkedin.com`
- WhatsApp: `https://wa.me/254738999923`

## Features Explained

### Hero Carousel
- Auto-rotates every 5 seconds
- Manual navigation with arrow buttons (Navy Blue)
- Dot indicators for slide selection
- Responsive text and buttons

### Product Filtering
- Filter by: All Products, Hollow Pots, Hollow Blocks, Solid Blocks
- WhatsApp integration for direct purchases
- Product specifications display

### Mobile Menu
- Hamburger menu toggle
- Background image support
- Smooth animations
- Auto-closes when navigating

### Contact Form
- Simple form validation
- Success message on submission
- Responsive layout

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance
- Optimized images
- Minimal CSS and JavaScript
- Fast page load times
- Smooth animations and transitions

## License
© 2024 Neat Construction. All rights reserved.

## Support
For customization or technical support, contact Neat Construction:
- Phone: +254 738 999 923
- Email: info@neatconstruction.com
