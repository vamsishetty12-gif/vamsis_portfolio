# Vamsi Shetty - Portfolio Website

A modern, responsive portfolio website built with Angular 17, featuring interactive charts, animations, and a professional design.

## Features

- 🎨 Modern UI with glassmorphism effects
- 📊 Interactive skill charts using Chart.js
- 🎭 Smooth animations and transitions
- 📱 Fully responsive design
- 🚀 Optimized for performance
- 💼 Professional resume data integration
- 🔧 Modal popups for detailed project/experience views

## Technologies Used

- Angular 17 (Standalone Components)
- Angular Material
- Chart.js
- SCSS
- TypeScript

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd vamsi-portfolio
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:4200`

## Building for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Deployment

This project is optimized for Vercel deployment. Simply connect your GitHub repository to Vercel for automatic deployments.

## Customization

### Adding Your Profile Image
Replace the placeholder image at `src/assets/images/placeholder-profile.svg` with your actual profile photo.

### Updating Resume Data
Modify the data in `src/app/portfolio/portfolio.component.ts` to reflect your personal information, skills, experience, and projects.

## Project Structure

```
src/
├── app/
│   ├── portfolio/              # Main portfolio component
│   ├── project-modal/          # Project details modal
│   ├── experience-modal/       # Experience details modal
│   └── app.component.*         # Root component
├── assets/
│   └── images/                 # Images and icons
└── styles.scss                 # Global styles
```

## License

This project is open source and available under the [MIT License](LICENSE).
