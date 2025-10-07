# Frontend - Real Estate Web3

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server (runs on port 3000)
npm start

# Build for production
npm build
```

## 🏗️ Tech Stack

- **React 18** - UI library
- **TailwindCSS** - Utility-first CSS framework
- **shadcn/ui** - Premium UI component library
- **lucide-react** - Modern icon library
- **React Router** - Client-side routing
- **CRACO** - Create React App Configuration Override

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/              # Reusable shadcn/ui components
│   ├── items/           # Item-specific components
│   └── layout/          # Layout components (Header, Footer)
├── pages/               # Page components (routing)
│   ├── Items.jsx        # Items list with search & pagination
│   ├── ItemDetail.jsx   # Individual item details
│   ├── Stats.jsx        # Statistics dashboard
│   └── App.jsx          # Root component with routing
├── state/               # State management (Context API)
├── lib/                 # Utility functions
└── index.css            # Global styles with Tailwind
```

## ✨ Features

### Items Page
- 📱 Responsive grid layout (1-4 columns)
- 🔍 Real-time search functionality
- 📄 Pagination with navigation controls
- ⏳ Loading skeletons
- 🎯 Empty states
- ♿ Full accessibility support

### Item Detail Page
- 🎴 Clean card-based layout
- 🔙 Back navigation
- ⚠️ Error handling with retry
- 📊 Detailed item information

### Statistics Dashboard
- 📈 Real-time stats display
- 🔄 Refresh functionality
- 💰 Total items, average price, inventory value
- ⚡ Server-side caching integration

## 🎨 Design System

### Colors
- **Primary**: Blue (`#3B82F6`)
- **Background**: White/Gray
- **Muted**: Gray tones
- **Destructive**: Red (errors)

### Components
- **Button**: Multiple variants (default, outline, ghost, link)
- **Card**: Content containers with shadow
- **Input**: Form inputs with focus states
- **Badge**: Category/tag display
- **Skeleton**: Loading placeholders

## ♿ Accessibility

- ✅ ARIA labels and roles
- ✅ Keyboard navigation
- ✅ Screen reader support
- ✅ Focus visible states
- ✅ Semantic HTML
- ✅ Live regions for dynamic content

## 🔌 Backend Integration

The frontend connects to the backend API at `http://localhost:4001`:

- `GET /api/items` - List items with pagination & search
- `GET /api/items/:id` - Get single item
- `GET /api/stats` - Get statistics (with server-side caching)

## 📝 Available Scripts

- `npm start` - Start development server (port 3000)
- `npm build` - Create production build
- `npm test` - Run tests

## 🛠️ Configuration

### Path Aliases
Configured via CRACO to support `@/` imports:
```js
import { Button } from '@/components/ui/button';
```

### TailwindCSS
Custom configuration in `tailwind.config.js` with:
- Custom color scheme
- Animations
- Dark mode support
- Container settings

## 📦 Key Dependencies

```json
{
  "react": "^18.2.0",
  "react-router-dom": "^6.23.0",
  "tailwindcss": "^4.1.14",
  "lucide-react": "^0.545.0",
  "class-variance-authority": "^0.7.1"
}
```

## 🎯 Best Practices

- ✅ Component reusability
- ✅ Error boundaries
- ✅ Loading states
- ✅ Accessible by default
- ✅ Responsive design
- ✅ Clean code organization
- ✅ Proper prop validation

## 🚧 Future Enhancements

- [ ] Dark mode toggle
- [ ] Route transitions
- [ ] Advanced filtering
- [ ] Infinite scroll option
- [ ] Form validation with item creation
- [ ] Data visualization charts
- [ ] Toast notifications
- [ ] Keyboard shortcuts

## 📚 Documentation

See `FRONTEND_REFACTOR.md` for detailed refactoring documentation.
