# PRAIMERO - Enterprise AI Solutions

A modern, visually stunning React website for PRAIMERO featuring 3D interactive cubes, noise gradient backgrounds, and smooth animations.

![PRAIMERO](https://img.shields.io/badge/PRAIMERO-Enterprise%20AI-5c6bc0?style=for-the-badge)

## 🚀 Features

- **3D Interactive Cubes** - Isometric cube grid that responds to hover
- **Noise Gradient Backgrounds** - Beautiful dark purple/pink/blue gradients with texture
- **White Noise Textures** - Subtle grain effect on light sections
- **Smooth Animations** - Framer Motion powered transitions
- **Responsive Design** - Works on all screen sizes
- **Modern UI** - Glassmorphism effects, gradient text, and more

## 📦 Tech Stack

- **React 18** - UI Framework
- **Vite** - Build Tool
- **Framer Motion** - Animations
- **React Router** - Navigation
- **CSS3** - Styling with CSS Variables

## 🛠️ Installation

1. **Navigate to the project folder:**
   ```powershell
   cd C:\Users\Events\Desktop\freela\version4
   ```

2. **Install dependencies:**
   ```powershell
   npm install
   ```

## 🏃 Running the Project

### Local Development
```powershell
npm run dev
```
Access at: `http://localhost:5173`

### Network Access (Share on WiFi)
To access from other devices on the same WiFi network:
```powershell
npm run dev -- --host --port 5176
```

Then access using your computer's IP address:
- `http://YOUR_IP:5176`

**To find your IP address:**
```powershell
ipconfig
```
Look for `IPv4 Address` (e.g., `192.168.1.100`)

Example: `http://192.168.1.100:5176`

## 📁 Project Structure

```
version4/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Footer/
│   │   │   ├── Footer.jsx
│   │   │   └── Footer.css
│   │   ├── Hero3D/
│   │   │   ├── Hero3D.jsx
│   │   │   └── Hero3D.css
│   │   ├── Intro/
│   │   │   ├── Intro.jsx
│   │   │   └── Intro.css
│   │   ├── Navbar/
│   │   │   ├── Navbar.jsx
│   │   │   └── Navbar.css
│   │   └── Services/
│   │       ├── Services.jsx
│   │       └── Services.css
│   ├── data/
│   │   └── services.js
│   ├── pages/
│   │   ├── Landing/
│   │   ├── ERP/
│   │   ├── Salesforce/
│   │   └── ServiceNow/
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## 🎨 Design Features

### Color Palette
- **Dark Gradient**: Purple (#1a0a1f) → Pink (#4a2040) → Blue (#1e3a5f)
- **Light Background**: #f5f5f5 with white noise texture
- **Accent**: Indigo Blue (#5c6bc0)
- **Text**: Navy (#002c62), Body (#6C757D)

### Sections
1. **Intro** - Animated logo reveal with noise gradient
2. **Navbar** - Glassmorphism with noise texture
3. **Hero** - 3D cube grid on white noise background
4. **Services** - Cards on dark noise gradient
5. **Footer** - Clean layout on white noise background

## 🔧 Build for Production

```powershell
npm run build
```

Preview the build:
```powershell
npm run preview -- --host
```

## 📱 All Project Versions

| Version | Port | Command |
|---------|------|---------|
| Root | 5173 | `cd C:\Users\Events\Desktop\freela; npm run dev -- --host --port 5173` |
| Version 2 | 5174 | `cd C:\Users\Events\Desktop\freela\version2; npm run dev -- --host --port 5174` |
| Version 3 | 5175 | `cd C:\Users\Events\Desktop\freela\version3; npm run dev -- --host --port 5175` |
| Version 4 | 5176 | `cd C:\Users\Events\Desktop\freela\version4; npm run dev -- --host --port 5176` |

## 📄 License

© 2026 PRAIMERO. All rights reserved.

