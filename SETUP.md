# Housing Management POC - Setup Guide

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Project

Start the React development server:
```bash
npm run dev
```

The app will open at `http://localhost:3000`

## Demo Credentials

| Role | Phone | Password |
|------|-------|----------|
| Super Admin | 9876543210 | admin123 |
| Society Admin | 9876543211 | society123 |
| Security Guard | 9876543212 | guard123 |

## Project Structure

```
src/
├── components/
│   ├── LoginScreen.jsx              # Section 1: Authentication
│   ├── Dashboard.jsx                # Section 5: Main shell with routing
│   ├── SuperAdminDashboard.jsx      # Section 2: Society Management
│   ├── SocietyAdminWorkspace.jsx    # Section 3: Assets & Users
│   ├── PermissionsPanel.jsx         # Section 4: Access Control
│   └── AuditLogDebugPanel.jsx       # Audit logging panel
├── context/
│   └── AppContext.jsx               # Global state management (React Context)
├── App.jsx                          # Main app component with routing
├── main.jsx                         # Entry point
└── index.css                        # Tailwind CSS imports
```

## Features

### Section 1: Universal Security & Authentication Screen
- 10-digit phone number validation
- Password visibility toggle
- Mock login with 1-second delay simulation
- System feedback banners
- Demo credentials for 3 roles

### Section 2: Super Admin Framework
- Society onboarding with form validation
- Active societies list view (card layout)
- Role master setup with checkboxes
- Permission management

### Section 3: Society Admin Setup Workspace
- Tab-based interface (Physical Assets & User Register)
- Apartment inventory management with bulk editing
- User profile creation with role assignment
- Dynamic apartment dropdown from live flats data
- Statistics dashboard (total, occupied, vacant)

### Section 4: Granular Access Whitelist Panel
- User selection interface
- Role-based permission filtering
- Select All / Reset Defaults actions
- Commit/Discard changes with mock persistence

### Section 5: Runtime Adaptive Shell
- Dynamic sidebar navigation based on permissions
- Role-based view rendering
- Admin-only audit log debug panel
- Mock audit logging for all actions
- Collapsible sidebar for mobile compatibility

## Technologies Used

- **React 18** - UI framework
- **React Router v6** - Client-side routing
- **React Context API** - Global state management
- **TailwindCSS** - Styling
- **Lucide React** - Icons
- **Vite** - Build tool

## Mock Data Engines

- **Users**: 3 hardcoded demo users with different roles
- **Societies**: In-memory array with default "Tower A"
- **Flats**: Pre-generated 4-floor, 4-unit structure (16 total)
- **Permissions**: Role-to-task mapping lookup table
- **Audit Logs**: In-memory transaction history with timestamps

## Key Features

### Authentication
- Mock login with 1-second delay
- Credential validation against hardcoded user array
- Permission payload saved to React Context

### State Management
- React Context API for global state
- Mock data persistence in component state
- No backend API calls (all local)

### Dynamic UI
- Sidebar navigation filtered by user permissions
- Role-based view rendering
- Contextual element visibility based on permissions

### Audit Logging
- All user actions logged to mock audit array
- Admin-only debug panel for viewing logs
- Timestamp and event type tracking
- CSV export functionality

## Mobile Compatibility

The application is fully responsive and mobile-compatible:
- Collapsible sidebar navigation
- Responsive grid layouts
- Touch-friendly buttons and inputs
- Mobile-optimized forms
- Adaptive table layouts

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## Notes

This is a POC application with:
- Mock data (no real backend)
- Client-side validation only
- In-memory state (data resets on page refresh)
- Demo credentials for testing
- All authentication is mock-based

For production use, integrate with a real backend API and implement proper authentication.
