# Nemiraj - Premium Full Stack Developer Portfolio

A world-class, premium, responsive portfolio website for a Full Stack Web Developer. Built with modern technologies and designed to attract freelance clients and recruiters.

## 🚀 Features

- **Modern Design**: Premium, minimal, futuristic design with glassmorphism effects
- **3D Animations**: Interactive 3D developer illustration using React Three Fiber
- **Smooth Animations**: Framer Motion and GSAP-powered animations throughout
- **Responsive Design**: Pixel-perfect layouts across all devices (desktop, laptop, tablet, mobile)
- **Smooth Scrolling**: Lenis smooth scroll for enhanced user experience
- **Interactive Elements**: Typing effects, hover animations, scroll reveals, and parallax effects
- **Contact Form**: EmailJS integration for seamless communication
- **GitHub Stats**: Display of coding activity and contributions
- **Accessibility**: ARIA labels, keyboard navigation, and semantic HTML
- **Performance Optimized**: Lazy loading, code splitting, and image optimization ready

## 🛠️ Technology Stack

### Frontend
- **React.js** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **TypeScript** - Type safety
- **Framer Motion** - Animations
- **GSAP** - Advanced animations
- **Three.js / React Three Fiber** - 3D graphics
- **Lucide React** - Icons

### Libraries & Tools
- **Lenis** - Smooth scrolling
- **React CountUp** - Animated counters
- **React Intersection Observer** - Scroll animations
- **EmailJS** - Contact form handling
- **React Hot Toast** - Toast notifications

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/nemiraj/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🏗️ Project Structure

```
portfolio/
├── public/                 # Static assets
├── src/
│   ├── components/
│   │   ├── ui/            # Reusable UI components
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Section.jsx
│   │   │   ├── Badge.jsx
│   │   │   ├── Navigation.jsx
│   │   │   ├── PageLoader.jsx
│   │   │   └── SmoothScroll.jsx
│   │   └── 3d/            # 3D components
│   │       └── Developer3D.jsx
│   ├── sections/          # Page sections
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Services.jsx
│   │   ├── Projects.jsx
│   │   ├── Process.jsx
│   │   ├── Experience.jsx
│   │   ├── Testimonials.jsx
│   │   ├── GitHub.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── hooks/             # Custom React hooks
│   │   ├── useTypewriter.jsx
│   │   └── useScrollReveal.jsx
│   ├── data/              # Static data
│   │   ├── skills.js
│   │   ├── services.js
│   │   ├── projects.js
│   │   ├── experience.js
│   │   ├── testimonials.js
│   │   └── socials.js
│   ├── types/             # TypeScript types
│   │   └── index.ts
│   ├── utils/             # Utility functions
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── tailwind.config.js     # Tailwind configuration
├── vite.config.js         # Vite configuration
└── package.json           # Dependencies
```

## 🎨 Customization

### Personal Information

Update the following files with your information:

1. **`src/data/socials.js`** - Update your social media links
2. **`src/data/projects.js`** - Add your projects
3. **`src/data/experience.js`** - Add your work experience
4. **`src/data/testimonials.js`** - Add client testimonials
5. **`src/sections/Hero.jsx`** - Update your name and introduction
6. **`src/sections/Contact.jsx`** - Configure EmailJS

### EmailJS Setup

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create a service and email template
3. Update the following in `src/sections/Contact.jsx`:
   ```javascript
   await emailjs.send(
     'YOUR_SERVICE_ID',      // Replace with your service ID
     'YOUR_TEMPLATE_ID',     // Replace with your template ID
     formData,
     'YOUR_PUBLIC_KEY'       // Replace with your public key
   );
   ```

### Color Theme

Modify colors in `tailwind.config.js`:
```javascript
colors: {
  background: '#050816',
  primary: '#2563EB',
  secondary: '#60A5FA',
  accent: '#14B8A6',
  // ... other colors
}
```

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Vercel will automatically detect Vite and configure the build
4. Deploy!

### Other Platforms

The project can be deployed to any platform that supports static sites:
- Netlify
- GitHub Pages
- Cloudflare Pages
- AWS Amplify

## 🌐 SEO Optimization

The portfolio includes:
- Semantic HTML structure
- Proper heading hierarchy
- Meta tags (add to `index.html`)
- Open Graph tags (add to `index.html`)
- Twitter Card tags (add to `index.html`)

Add your SEO meta tags in `public/index.html`:
```html
<meta name="description" content="Your description">
<meta property="og:title" content="Your title">
<meta property="og:description" content="Your description">
<meta property="og:image" content="Your image URL">
```

## ♿ Accessibility

- Keyboard navigation support
- ARIA labels on interactive elements
- Proper color contrast ratios
- Focus states for all interactive elements
- Alt text for images
- Semantic HTML structure

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Laptop: 1024px - 1280px
- Desktop: > 1280px

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Nemiraj**
- GitHub: [@nemiraj](https://github.com/nemiraj)
- LinkedIn: [nemiraj](https://linkedin.com/in/nemiraj)

## 🙏 Acknowledgments

- Design inspiration from Awwwards-winning portfolios
- Icons by [Lucide](https://lucide.dev)
- Fonts by [Google Fonts](https://fonts.google.com)
- Animation libraries: [Framer Motion](https://www.framer.com/motion/), [GSAP](https://gsap.com)

---

Built with ❤️ using React, Vite, and Tailwind CSS
