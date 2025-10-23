# Wellnex Systems - Landing Page

A modern, production-ready landing page for Wellnex Systems built with React, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Modern Tech Stack**: React 19, Vite, Tailwind CSS v4
- **Smooth Animations**: Framer Motion for engaging user experience
- **Responsive Design**: Mobile-first approach, works on all devices
- **Production Ready**: Optimized build with code splitting
- **Clean Architecture**: Component-based structure for easy maintenance

## 📦 Tech Stack

- **React 19** - Latest React with improved performance
- **Vite** - Lightning-fast build tool
- **Tailwind CSS v4** - Utility-first CSS framework
- **Framer Motion** - Production-ready animation library
- **Lucide React** - Beautiful, consistent icons

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Development

The development server runs at `http://localhost:5173/`

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   │   ├── Button.jsx
│   │   └── Card.jsx
│   ├── Hero.jsx      # Hero section
│   ├── About.jsx     # About section
│   ├── Apps.jsx      # Flagship apps showcase
│   ├── WhyWellnex.jsx
│   ├── ComingSoon.jsx
│   ├── Testimonials.jsx
│   ├── CTA.jsx
│   └── Footer.jsx
├── lib/
│   └── utils.js      # Utility functions
├── App.jsx           # Main app component
├── main.jsx          # Entry point
└── index.css         # Global styles
```

## 🎨 Customization

### Colors

Edit `tailwind.config.js` to customize the color palette:

```javascript
colors: {
  primary: {
    // Your custom colors
  },
}
```

### Content

All content is in the component files. Simply edit the text in:

- `src/components/Hero.jsx` - Hero section
- `src/components/About.jsx` - About content
- `src/components/Apps.jsx` - App features
- etc.

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The optimized files will be in the `dist/` directory.

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod
```

## 📄 License

© 2025 Wellnex Systems. All rights reserved.

## 🤝 Contact

- Email: info@wellnexsystems.com
- Website: www.wellnexsystems.com
