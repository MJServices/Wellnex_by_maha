# 🚀 Quick Start Guide

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:5173` in your browser.

### 3. Build for Production

```bash
npm run build
```

Production files will be in the `dist/` folder.

### 4. Preview Production Build

```bash
npm run preview
```

## 📝 Making Changes

### Update Content

- **Hero Section**: Edit `src/components/Hero.jsx`
- **About Section**: Edit `src/components/About.jsx`
- **Apps Section**: Edit `src/components/Apps.jsx`
- **Footer**: Edit `src/components/Footer.jsx`

### Customize Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: {
    600: '#0284c7', // Change this
  },
}
```

### Add New Components

1. Create file in `src/components/`
2. Import in `src/App.jsx`
3. Add to the component tree

## 🚀 Deploy

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Manual Deploy

1. Run `npm run build`
2. Upload `dist/` folder to your hosting provider

## 🎨 Features Included

✅ Fully responsive design
✅ Smooth animations with Framer Motion
✅ SEO optimized
✅ Production ready
✅ Fast loading times
✅ Modern UI components
✅ Accessible design

## 📞 Support

For issues or questions:

- Email: info@wellnexsystems.com
- Website: www.wellnexsystems.com

---

**Built with ❤️ using React, Tailwind CSS, and Vite**
