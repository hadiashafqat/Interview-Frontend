# Sales Order Management Dashboard

A fully functional and visually striking Sales Order Management Dashboard built with Next.js (App Router), Material UI v5, and Axios.

## Features

- 🎨 **Cyberpunk-themed UI** - Dark mode with neon purple, pink, teal, and cyan accents
- 📊 **Orders Management** - View, approve, reject, and delete orders
- 🔍 **Order Details Modal** - Animated modal showing complete order information and order lines
- 🎭 **Smooth Animations** - Framer Motion for page transitions and modal animations
- 📱 **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- 🎯 **Full API Integration** - Connected to backend at `http://localhost:5001/api`

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **UI Library**: Material UI v5
- **HTTP Client**: Axios
- **Animation**: Framer Motion
- **Theme**: Custom cyberpunk dark theme

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Backend running at `http://localhost:5001/api`

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
app/
├── components/
│   ├── Sidebar.js          # Persistent navigation sidebar
│   ├── Topbar.js           # Top navigation bar
│   ├── LayoutWrapper.js    # Client-side layout wrapper
│   └── OrderDetailsModal.js # Order details modal component
├── lib/
│   └── api.js              # Axios API configuration
├── theme/
│   └── theme.js            # MUI cyberpunk theme
├── orders/
│   └── page.js             # Orders management page (main functional page)
├── reports/
│   └── page.js             # Reports placeholder
├── settings/
│   └── page.js             # Settings placeholder
├── layout.js               # Root layout with ThemeProvider
├── page.js                 # Dashboard placeholder
└── globals.css             # Global styles
```

## API Endpoints

The application connects to the following backend endpoints:

- `GET /orders` - Fetch all orders
- `GET /orders/:id` - Fetch order details
- `PUT /orders/:id/status` - Update order status (approve/reject)
- `DELETE /orders/:id` - Delete an order

## Features in Detail

### Orders Page
- Displays all orders in a table format
- Columns: Order ID, Customer Code, User ID, Created Date, Status
- Actions: View Details, Approve, Reject, Delete
- Status chips with color coding (Processed=green, Rejected=red, Delivered=blue)

### Order Details Modal
- Animated modal with fade and scale transitions
- Displays order header information (GTN No, Customer Code, User, Date, Status, Remarks)
- Order lines table with all relevant fields
- Computed values for SO_Val and Approved_Val

## Development

- The app uses Next.js App Router structure
- All pages are client components (`'use client'`)
- Framer Motion is used for smooth page transitions
- Material UI theme is customized with cyberpunk colors

## Notes

- Ensure the backend is running before starting the frontend
- The app will show an error message if the backend is not accessible
- All API calls use the centralized Axios instance from `lib/api.js`


