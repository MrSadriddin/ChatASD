# ChatASD Frontend

🚀 Next.js asosidagi modern chat ilovasi frontend qismi. AI assistant bilan real-time suhbatlar uchun interaktiv interface.

## 📋 Loyiha Haqida

**ChatASD** - bu Artificial Intelligence assistenti bilan suhbatlarni samarali xizmat qiladigan web-platform. Foydalanuvchilar chat yaratishlari, o'z gezishtlarini saqlashi va real-time AI javoblarini olishlari mumkin.

### Asosiy Xususiyatlar
- ✅ Real-time chat messaging Socket.IO orqali
- ✅ User authentication va Authorization
- ✅ Chat history saqlanishi va boshqaruvi
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Admin va User dashboard-lari
- ✅ Chat o'chirish va management
- ✅ Loading states va error handling
- ✅ Modern UI/UX Shadcn/ui components bilan

---

## 🛠️ Texnologiyalar va Stack

### Frontend Stack
- **Next.js 14+** - React framework
- **React 18+** - UI library
- **TypeScript/JavaScript** - Programming language
- **Tailwind CSS** - Styling
- **Socket.IO Client** - Real-time communication
- **Axios** - HTTP client
- **Shadcn/ui** - Component library
- **Lucide React** - Icons
- **React Markdown** - Markdown rendering

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Node Package Manager (npm)** - Dependency management

---

## 📁 Loyiha Strukturasi

```
chat-asd-frontend/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── globals.css           # Global styles
│   │   ├── layout.js             # Root layout
│   │   ├── page.js               # Home page
│   │   ├── chat/
│   │   │   └── [chatId]/
│   │   │       └── page.jsx       # Chat interface (dynamic)
│   │   ├── dashboard/
│   │   │   ├── admin/
│   │   │   │   └── page.js        # Admin dashboard
│   │   │   └── user/
│   │   │       └── page.js        # User dashboard
│   │   ├── login/
│   │   │   └── page.js            # Login page
│   │   └── register/
│   │       └── page.js            # Registration page
│   │
│   ├── components/                # React components
│   │   ├── ChatInput.jsx          # Chat message input
│   │   ├── ChatMessages.jsx       # Messages display
│   │   ├── Navbar.jsx             # Navigation bar
│   │   ├── Sidebar.jsx            # Side navigation
│   │   └── ui/                    # UI Components (Shadcn)
│   │       ├── alert.jsx
│   │       ├── badge.jsx
│   │       ├── button.jsx
│   │       ├── card.jsx
│   │       ├── dropdown-menu.jsx
│   │       ├── input.jsx
│   │       ├── label.jsx
│   │       ├── scroll-area.jsx
│   │       ├── sheet.jsx
│   │       └── skeleton.jsx
│   │
│   └── lib/
│       └── utils.js               # Utility functions
│
├── public/                        # Static files
├── components.json                # Shadcn config
├── jsconfig.json                  # JavaScript config
├── package.json                   # Dependencies
├── postcss.config.mjs             # PostCSS config
└── README.md                      # Documentation
```

---

## 🚀 Boshlashni Qo'llanicha

### 1. Prerequisites
Node.js 18+ va npm/yarn o'rnatilgan bo'lishi kerak.

### 2. Setup

```bash
# Repository klonlash
git clone <repository-url>
cd chat-asd-frontend

# Dependencies o'rnatish
npm install

# Environment variables setup
echo "NEXT_PUBLIC_BACKEND_URL=http://localhost:3001" > .env.local
```

### 3. Development Server ishga tushirish

```bash
npm run dev
```

Localhost'da ishlaydi: [http://localhost:3000](http://localhost:3000)

### 4. Production build

```bash
npm run build
npm run start
```

---

## 📝 Asosiy Componentlar

### 🎭 Pages (Sahifalar)

#### `app/chat/[chatId]/page.jsx`
- **Maqsadi**: Chat interfaceyi
- **Xususiyatlar**:
  - Real-time messaging Socket.IO bilan
  - Message history ko'rsatish
  - User va AI javoblarini render qilish
  - Chat o'chirish functionality

#### `app/dashboard/user/page.js`
- **Maqsadi**: Foydalanuvchi dashboard
- **Xususiyatlar**:
  - Recent chats list
  - Quick statistics
  - New chat creation
  - Chat history

#### `app/dashboard/admin/page.js`
- **Maqsadi**: Admin panel
- **Xususiyatlar**:
  - Analytics ma'lumotlari
  - Users management
  - Chat statistics
  - System overview

#### `app/login/page.js` va `app/register/page.js`
- Authentication pages
- Foydalanuvchi login/register

### 🧩 Components (Komponentlar)

#### `ChatMessages.jsx`
```jsx
- Props: messages, aiTyping
- Funktionaliteti:
  - Messages list render qilish
  - Markdown support
  - Copy to clipboard
  - Loading animation
  - Empty state
```

#### `ChatInput.jsx`
```jsx
- Props: onSendMessage, disabled
- Funktionaliteti:
  - Message input
  - Send button
  - Loading state
  - Enter to send
```

#### `Navbar.jsx`
```jsx
- Props: user, chatId, onToggleSidebar, isSidebarOpen
- Funktionaliteti:
  - Logo va app name
  - User menu
  - Chat delete button
  - Sidebar toggle (mobile)
  - Responsive design
```

#### `Sidebar.jsx`
```jsx
- Props: chats, onNewChat, isOpen, onClose
- Funktionaliteti:
  - Chat history
  - New chat button
  - Navigation
  - Responsive sheet (mobile)
  - Conversation counter
```

---

## 🔌 API Integration

### Backend Endpoints

```javascript
// Authentication
GET  /api/auth/me                 // Current user info

// Chat Management
GET  /api/chat/list               // Barcha chatlarni olish
GET  /api/chat/:chatId            // Specific chat olish
POST /api/chat/create             // Yangi chat yaratish
DELETE /api/chat/:chatId          // Chat o'chirish

// Admin
GET  /api/admin/analytics         // Analytics data
GET  /api/admin/users             // Users list
GET  /api/admin/chats             // Chats list

// Real-time (Socket.IO)
socket.on("message")              // New message event
socket.emit("send_message")       // Send message event
```

### Environment Variables

```env
# .env.local
NEXT_PUBLIC_BACKEND_URL=http://localhost:3001
```

---

## 🎨 Design System

### Color Palette
- **Primary**: Black (#000000)
- **Secondary**: White (#FFFFFF)
- **Accent**: Gray series
- **Danger**: Red tones

### Typography
- **Headers**: Bold, large font sizes
- **Body**: Regular weight, readable sizes
- **UI Text**: Small, medium sizes

### Responsive Breakpoints
- **Mobile**: < 768px (md)
- **Tablet**: 768px - 1024px (lg)
- **Desktop**: > 1024px

---

## 🔐 Authentication Flow

```
1. User registers/logs in
2. Backend verifies credentials
3. JWT token issued
4. Token saved in cookies (withCredentials)
5. All API requests include auth headers
6. Protected routes check authentication
7. On auth failure → redirect to /login
```

---

## 💬 Real-time Messaging (Socket.IO)

### Connection Flow
```javascript
1. User sends message via ChatInput
2. Message added to UI optimistically
3. Socket.IO sends message to backend
4. Backend saves to database
5. AI generates response
6. Socket.IO broadcasts response
7. UI updates with AI message
8. Chat refresh in sidebar
```

### Events
- `connect` - Socket connection
- `message` - New message received
- `send_message` - Send message
- `error` - Error handling
- `disconnect` - Connection closed

---

## 📱 Responsive Design

### Mobile Optimization
- Hamburger menu for navigation
- Collapsible sidebar
- Touch-friendly buttons
- Optimized input field
- Full-screen chat view

### Tablet & Desktop
- Visible sidebar
- Split layout
- Large text
- Hover effects

---

## 🧪 Performance Optimizations

- ✅ Next.js Image Optimization
- ✅ Code Splitting
- ✅ Dynamic imports
- ✅ CSS modules
- ✅ Skeleton loading
- ✅ Lazy loading messages
- ✅ Efficient state management

---

## 🐛 Error Handling

### Frontend Error Management
```javascript
- Try-catch blocks
- Error boundaries
- User-friendly messages
- Toast notifications (opsional)
- Fallback UI components
- Loading states
```

---

## 🔄 State Management

### Context API & React Hooks
```javascript
- useState: Local component state
- useEffect: Side effects
- useRouter: Navigation
- usePathname: Current route
- useParams: Dynamic route params
```

### Data Flow
```
Component → API Call → Backend
                ↓
            Response
                ↓
          setState → Re-render
```

---

## 📦 Installation & Dependencies

### Main Dependencies
```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "axios": "latest",
    "socket.io-client": "latest",
    "react-markdown": "latest",
    "lucide-react": "latest",
    "clsx": "latest",
    "tailwind-merge": "latest"
  },
  "devDependencies": {
    "tailwindcss": "latest",
    "postcss": "latest",
    "autoprefixer": "latest",
    "eslint": "latest"
  }
}
```

---

## 🚀 Deployment

### Vercel Deployment (Recommended)

```bash
# 1. Vercel CLI o'rnatish
npm install -g vercel

# 2. Login qilish
vercel login

# 3. Deploy qilish
vercel

# 4. Environment variables qo'shish
# Vercel dashboard → Settings → Environment Variables
# NEXT_PUBLIC_BACKEND_URL={production-backend-url}
```

### Other Platforms
- **Netlify**: `npm run build` output deploy qilish
- **AWS Amplify**: Automatic deployments
- **Docker**: Containerize application

---

## 📚 API Documentation

### User Dashboard Endpoints
```javascript
// Foydalanuvchi ma'lumotlarini olish
axios.get('/api/auth/me', { withCredentials: true })

// Foydalanuvchining chatlarini olish
axios.get('/api/chat/list', { withCredentials: true })

// Yangi chat yaratish
axios.post('/api/chat/create', {}, { withCredentials: true })
```

### Chat Operations
```javascript
// Specific chat ma'lumotlarini olish
axios.get(`/api/chat/${chatId}`, { withCredentials: true })

// Chat o'chirish
axios.delete(`/api/chat/${chatId}`, { withCredentials: true })
```

---

## 🎯 Future Enhancements

- [ ] Dark mode support
- [ ] Multi-language i18n
- [ ] File upload support
- [ ] Voice messaging
- [ ] Chat sharing features
- [ ] Advanced search
- [ ] Chat categorization
- [ ] User preferences
- [ ] Rich text editor
- [ ] Notification system

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📄 License

Bu loyiha MIT License ostida taqsimlanadi. Batafsil [LICENSE](LICENSE) faylida.

---

## 👨‍💻 O'zgaruvchilar

- **Sadriddin Axmadullayev** - Lead Developer

---

## 📞 Support

Agar savollar yoki muammolar bo'lsa:
- Issues tab'da bug report qiling
- GitHub Discussions'da savollar bering
- Email orqali murojaat qiling

---

## 🙏 Rahmat

- Shadcn/ui - Component library
- Next.js community
- Tailwind CSS
- Socket.IO
- React community

---

**Oxirgi yangilanish**: November 2025 | **Versiya**: 1.0.0
