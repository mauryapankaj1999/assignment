# Frontend Assignment - Next.js Image Gallery

A modern Next.js application featuring JWT authentication, idle user handling, and an image gallery with search functionality.

## Features

- **User Authentication**: Register and login with JWT token-based authentication
- **Idle User Handling**: Automatic logout after 2 minutes of inactivity
- **Image Gallery**: Fetches and displays images from JSONPlaceholder API
- **Search Functionality**: Real-time search and filtering of images by title
- **Protected Routes**: Secure access to authenticated pages
- **Responsive Design**: Modern UI with Tailwind CSS
- **Error Handling**: Comprehensive error handling and user feedback
- **TypeScript**: Full TypeScript support for type safety

## Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

## Installation

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Authentication

**Test Accounts:**

- Username: `admin`, Password: `password123`
- Username: `user`, Password: `user123`

**Or create a new account:**

1. Click "Create a new account" on the login page
2. Fill in the registration form
3. Your account will be created and you'll be automatically logged in

### Image Gallery

1. After logging in, you'll see the home page with the image gallery
2. Use the search bar to filter images by title
3. Images are fetched from the JSONPlaceholder API
4. The search updates in real-time as you type

### Idle User Handling

- The application automatically detects user inactivity
- After 2 minutes of no activity, you'll be logged out automatically
- A notification will appear: "You've been logged out due to inactivity"

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page (protected)
│   ├── login/             # Login page
│   └── register/          # Registration page
├── components/            # React components
│   ├── AuthForm.tsx       # Login/Register form
│   ├── Header.tsx         # Navigation header
│   ├── ImageList.tsx      # Image gallery component
│   ├── ProtectedRoute.tsx # Route protection wrapper
│   └── SearchBar.tsx      # Search input component
├── hooks/                 # Custom React hooks
│   ├── useAuth.ts         # Authentication state management
│   └── useIdleTimeout.ts  # Idle user detection
├── lib/                   # Utility libraries
│   ├── api.ts             # API service functions
│   └── auth.ts            # Authentication utilities
└── types/                 # TypeScript type definitions
    ├── auth.ts            # Authentication types
    └── api.ts             # API response types
```

## Technical Details

### Authentication

- JWT tokens are stored in HTTP-only cookies
- Token expiration is set to 24 hours
- Automatic token validation on page load
- Secure logout with token cleanup

### Idle User Detection

- Monitors user activity (mouse, keyboard, touch, scroll)
- 2-minute timeout before automatic logout
- Activity resets the timer
- Only active when user is authenticated

### API Integration

- Fetches images from JSONPlaceholder API
- Client-side search and filtering
- Error handling for network failures
- Loading states for better UX

### Security Features

- Protected routes with authentication checks
- JWT token validation
- Secure password handling (client-side only for demo)
- XSS protection with proper input sanitization

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Technologies Used

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **JWT** - Authentication
- **js-cookie** - Cookie management
- **JSONPlaceholder API** - Image data

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- This is a frontend-only implementation for demonstration purposes
- In a production environment, authentication should be handled by a secure backend
- The JWT secret should be properly secured and not exposed in client-side code
- User data is stored in memory and will be lost on page refresh (intended for demo)

## Troubleshooting

**Common Issues:**

1. **Port already in use**: Change the port with `npm run dev -- -p 3001`
2. **Module not found**: Run `npm install` to ensure all dependencies are installed
3. **TypeScript errors**: Make sure you're using Node.js 14+ and the latest npm version

For any issues or questions, please check the console for error messages and ensure all dependencies are properly installed.
