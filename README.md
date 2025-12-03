# Fill Step - AI & Software Agency Landing Page 🚀

<div align="center">
  
![Fill Step](https://img.shields.io/badge/Fill%20Step-AI%20%26%20Software%20Agency-3b82f6?style=for-the-badge)
![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-3178C6?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-6.2.0-646CFF?style=for-the-badge&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4.18-38B2AC?style=for-the-badge&logo=tailwind-css)

A premium, modern landing page for Fill Step - a high-end software and AI automation agency.

[Live Demo](https://agency-fillstep.vercel.app) • [Report Bug](https://github.com/Jhoiner243/agency-fillstep/issues) • [Request Feature](https://github.com/Jhoiner243/agency-fillstep/issues)

</div>

---

## ✨ Features

### 🎨 **Premium Design**
- **Instrument Serif Typography** - Editorial-grade font for a sophisticated look
- **Smooth Scroll** - Lenis-powered momentum scrolling for buttery smooth navigation
- **Resizable Navbar** - Elegant animated navbar that adapts on scroll
- **Cinematic Video Section** - Full-width scroll-triggered video showcase
- **Noise Texture Overlay** - Subtle film grain effect for premium aesthetics

### 🤖 **AI Integration**
- **Gemini AI Consultant** - Interactive AI-powered project roadmap generator
- **Real-time Responses** - Instant technical consultations powered by Google's Gemini AI
- **Bilingual Support** - Automatic language detection (English/Spanish)

### 🌐 **Internationalization**
- **Auto-detect Language** - Detects user's browser language
- **English & Spanish** - Full bilingual support
- **Dynamic Content** - All UI text adapts to selected language

### ✨ **Animations**
- **GSAP ScrollTrigger** - Professional scroll-based animations
- **Framer Motion** - Smooth UI transitions and interactions
- **One-time Triggers** - Optimized animation playback

### 📱 **Responsive**
- **Mobile-first Design** - Optimized for all screen sizes
- **Touch-friendly** - Enhanced mobile navigation and interactions
- **Adaptive Layouts** - Seamless experience across devices

---

## 🛠️ Tech Stack

### Core
- **[React 19.2.0](https://react.dev/)** - UI library
- **[TypeScript 5.8.2](https://www.typescriptlang.org/)** - Type safety
- **[Vite 6.2.0](https://vitejs.dev/)** - Build tool & dev server

### Styling
- **[Tailwind CSS 3.4.18](https://tailwindcss.com/)** - Utility-first CSS
- **[PostCSS](https://postcss.org/)** - CSS transformations
- **[shadcn/ui](https://ui.shadcn.com/)** - UI component library

### Animations
- **[GSAP 3.13.0](https://greensock.com/gsap/)** - Professional animations
- **[Lenis 1.3.15](https://lenis.studiofreight.com/)** - Smooth scroll
- **[Framer Motion](https://www.framer.com/motion/)** - React animations

### AI & APIs
- **[Google Gemini AI](https://ai.google.dev/)** - AI-powered consultations
- **[@google/genai](https://www.npmjs.com/package/@google/genai)** - Official Gemini SDK

### Icons & Assets
- **[Lucide React](https://lucide.dev/)** - Icon library
- **[Tabler Icons](https://tabler-icons.io/)** - Additional icons
- **[Cloudinary](https://cloudinary.com/)** - Media hosting

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.x or higher
- **npm** or **yarn**
- **Google Gemini API Key** - Get one at [Google AI Studio](https://aistudio.google.com/apikey)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Jhoiner243/agency-fillstep.git
   cd agency-fillstep
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to `http://localhost:3000`

---

## 📦 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🌍 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_GEMINI_API_KEY` | Google Gemini API key for AI features | Yes |

> **Note:** All environment variables must be prefixed with `VITE_` to be accessible in the browser.

---

## 📁 Project Structure

```
fillstep-software-agency/
├── components/           # React components
│   ├── ui/              # shadcn/ui components
│   ├── AIConsultant.tsx # AI consultant widget
│   ├── Button.tsx       # Custom button component
│   ├── CursorFollower.tsx # Cursor animation
│   └── navbar.tsx       # Navigation component
├── hooks/               # Custom React hooks
│   ├── use-media.ts     # Media query hook
│   └── use-translate.ts # i18n hook
├── services/            # API services
│   └── geminiService.ts # Gemini AI integration
├── public/              # Static assets
│   ├── logo-nav.svg     # Logo
│   └── videos/          # Video assets
├── App.tsx             # Main application component
├── index.tsx           # Application entry point
├── translations.ts     # i18n translations
├── tailwind.config.js  # Tailwind configuration
├── vite.config.ts      # Vite configuration
└── package.json        # Dependencies
```

---

## 🎨 Design Philosophy

This landing page embodies Fill Step's commitment to **premium design** and **cutting-edge technology**:

- **Editorial Typography** - Instrument Serif creates an upscale, editorial aesthetic
- **Subtle Animations** - GSAP-powered scroll effects that feel natural and professional
- **Premium Details** - Film grain texture, backdrop blur, and refined spacing
- **Modern Stack** - Latest React, TypeScript, and Vite for optimal performance

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is proprietary and confidential. All rights reserved © Fill Step 2025.

---

## 👥 Authors

**Fill Step Team**
- Website: [fillstep.com](https://fillstep.com)
- Email: hello@fillstep.com
- GitHub: [@Jhoiner243](https://github.com/Jhoiner243)

---

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the beautiful UI components
- [Aceternity](https://ui.aceternity.com/) for the resizable navbar inspiration
- [WeGrow Design](https://www.wegrow.design/) for design inspiration
- [Google AI Studio](https://aistudio.google.com/) for Gemini AI integration

---

<div align="center">

**Built with ❤️ by Fill Step**

[⬆ Back to Top](#fill-step---ai--software-agency-landing-page-)

</div>
