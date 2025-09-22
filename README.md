# BOASHC Electric Bike Owner Manual

A modern, responsive single-page website for electric bike user manual built with React, Next.js 14, and Tailwind CSS.

## Features

- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Modern UI**: Clean, tech-inspired design with blue, black, and white color scheme
- **Interactive Elements**: Smooth scrolling navigation, FAQ accordion, hover effects
- **Complete Manual**: Covers all aspects from product features to maintenance
- **Accessibility**: Built with semantic HTML and proper ARIA attributes

## Sections

1. **Header Navigation**: Brand logo and smooth-scrolling navigation menu
2. **Hero Section**: Eye-catching banner with main tagline "Safe, Eco-Friendly Ride Freely"
3. **Product Features**: 4 key selling points with icons and descriptions
4. **Safety Guide**: Important safety reminders in card format
5. **Usage Guide**: Step-by-step instructions for using the e-bike
6. **Maintenance**: Regular maintenance checklist and schedule
7. **FAQ**: Expandable accordion with common questions
8. **Contact**: Multiple contact methods including email, phone, and QR code

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Language**: TypeScript
- **Animations**: CSS transitions and Tailwind animations

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx          # Root layout component
│   └── page.tsx            # Main page component
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind configuration
├── postcss.config.js       # PostCSS configuration
└── next.config.js          # Next.js configuration
```

## Customization

### Colors

The primary color scheme can be customized in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    900: '#1e3a8a',
  },
}
```

### Content

All content is located in the main `page.tsx` component and can be easily modified:

- FAQ data in the `faqData` array
- Navigation items in the `navItems` array
- Feature cards, safety tips, and maintenance items in their respective sections

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for your own electric bike manual or similar applications.
