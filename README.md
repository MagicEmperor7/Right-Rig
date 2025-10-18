# Device Selection App - React Version

A modern React application that helps users choose between laptops and desktops based on their needs and budget.

## Features

- Interactive device selection flow (Laptop/Desktop)
- Use case selection (Video Editing, Gaming, Office Work, Student, Custom PC)
- Budget-based filtering (₹30k - ₹100k)
- Product recommendations with specs and pricing
- Smooth animations and responsive design
- Component-based architecture

## Tech Stack

- React 19
- Vite (Build tool)
- CSS3 with animations
- Modern ES6+ JavaScript

## Getting Started

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── DeviceSelection.jsx    # Initial device choice
│   ├── UseCaseSelection.jsx   # Use case selection
│   ├── BudgetSelection.jsx    # Budget range selection
│   └── ProductList.jsx        # Product display
├── data/
│   └── products.js            # Product catalog
├── App.jsx                    # Main app component
├── App.css                    # App styles
├── main.jsx                   # Entry point
└── index.css                  # Global styles
```

## Migration from Vanilla JS

This React version maintains all functionality from the original vanilla JavaScript implementation:
- ✅ Device selection flow
- ✅ Use case filtering
- ✅ Budget-based product filtering
- ✅ Back navigation
- ✅ All animations and styling
- ✅ Custom PC option for desktops

## Improvements

- Component-based architecture for better maintainability
- React state management instead of DOM manipulation
- Cleaner separation of concerns
- Easier to extend and test
- Better performance with virtual DOM
