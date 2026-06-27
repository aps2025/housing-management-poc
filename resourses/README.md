# Housing Management POC - React UI

A proof-of-concept React application for housing management with role-based access control, mock data engines, and adaptive UI.

## Features

- **Section 1: Universal Security & Authentication Screen**
  - 10-digit phone number validation
  - Password visibility toggle
  - Mock login with 1-second delay simulation
  - System feedback banners
  - Demo credentials included

- **Section 2: Super Admin Framework**
  - Society onboarding with form validation
  - Active societies list view
  - Role master setup with checkboxes

- **Section 3: Society Admin Setup Workspace**
  - Tab-based interface (Physical Assets & User Register)
  - Building structure definition
  - Apartment inventory management with bulk editing
  - User profile creation with role assignment
  - Dynamic apartment dropdown from live flats data

- **Section 4: Granular Access Whitelist Panel**
  - User selection interface
  - Role-based permission filtering
  - Select All / Reset Defaults actions
  - Commit/Discard changes with mock persistence

- **Section 5: Runtime Adaptive Shell**
  - Dynamic sidebar navigation based on permissions
  - Role-based view rendering
  - Admin-only audit log debug panel
  - Mock audit logging for all actions

## Tech Stack

- **React 18** - UI framework
- **React Router v6** - Client-side routing
- **TailwindCSS** - Styling
- **Lucide React** - Icons
- **Vite** - Build tool

## Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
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
│   ├── LoginScreen.jsx           # Section 1: Authentication
│   ├── SuperAdminDashboard.jsx   # Section 2: Society Management
│   ├── SocietyAdminWorkspace.jsx # Section 3: Assets & Users
│   ├── PermissionsPanel.jsx      # Section 4: Access Control
│   ├── Dashboard.jsx             # Section 5: Main shell with routing
│   └── AuditLogDebugPanel.jsx    # Audit logging panel
├── context/
│   └── AppContext.jsx            # Global state management
├── App.jsx                       # Main app component
├── main.jsx                      # Entry point
└── index.css                     # Global styles
```

## Mock Data Engines

- **Users**: Hardcoded array with 3 demo users
- **Societies**: In-memory array with default "Tower A"
- **Flats**: Pre-generated 4-floor, 16-unit structure
- **Permissions**: Role-to-task mapping lookup table
- **Audit Logs**: In-memory transaction history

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

## Notes

This is a POC application with:
- Mock data (no real backend)
- Client-side validation only
- In-memory state (data resets on page refresh)
- Demo credentials for testing

For production use, integrate with a real backend API and implement proper authentication.
