# FinPulse — Business Transaction Analytics Dashboard

A modern, responsive fintech dashboard for monitoring business transactions, analyzing payment performance, and understanding revenue trends through interactive data visualizations.

FinPulse is a frontend-focused business analytics application built with React, JavaScript, Tailwind CSS, and Recharts. It provides an intuitive interface for exploring transaction data, monitoring key metrics, and analyzing customer activity.

## Overview

FinPulse simulates a business transaction analytics platform where users can monitor payment performance, explore transaction records, analyze customer spending, and customize dashboard preferences.

The application uses 1,000 locally generated transaction records to demonstrate practical frontend data handling, filtering, and analytics workflows.

## Live Demo

**Live Application:** https://getfinpulse.vercel.app/

Explore the FinPulse dashboard, manage simulated transactions,
analyze customer activity, and customize application settings.

## Key Features

### Dashboard & Analytics
- Interactive KPI cards for transaction and payment metrics.
- Revenue trend and transaction volume charts.
- Payment status and payment method distribution charts.
- Date range filtering, including custom date selection.
- Dynamic dashboard metrics and visualizations based on filtered data.

### Transaction Management
- Search transactions by transaction ID or customer name.
- Filter transactions by payment status and payment method.
- Sort transactions by date and transaction amount.
- Pagination with page navigation.
- Transaction details drawer with interactive controls.
- Export filtered and sorted transaction records to CSV.

### Customer Analytics
- Search customers by name or customer ID.
- Sort customer records.
- Customer spending and transaction metrics.
- Top five customers ranked by successful transaction value.
- Customer details with recent transaction history.

### Application Settings
- Customizable business profile information.
- Date format preferences.
- Light and dark theme preferences.
- Persistent settings using browser localStorage.
- Save and reset functionality.

### User Experience
- Responsive dashboard interface.
- Reusable React components.
- Custom dropdown component with keyboard navigation and accessibility support.
- Empty states and interactive feedback.
- Consistent styling across application pages.

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Component-based UI development |
| JavaScript (ES6+) | Application logic and data processing |
| Tailwind CSS v4 | Responsive styling |
| Vite | Development server and production build |
| React Router | Client-side navigation |
| Recharts | Interactive data visualizations |
| Vitest | Unit and component testing |
| React Testing Library | Component behavior testing |
| User Event | Simulating user interactions |
| Oxlint | Code quality and linting |
| Git & GitHub | Version control |

## Project Structure

```text
FinPulse/
├── public/
│   └── favicon.png
├── src/
│   ├── components/
│   │   ├── charts/
│   │   │   ├── PaymentMethodChart.jsx
│   │   │   ├── PaymentStatusChart.jsx
│   │   │   ├── RevenueTrendChart.jsx
│   │   │   └── TransactionVolumeChart.jsx
│   │   ├── CustomSelect.jsx
│   │   ├── CustomSelect.test.jsx
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── StatCard.jsx
│   │   └── StatCard.test.jsx
│   ├── data/
│   │   └── mockTransactions.js
│   ├── pages/
│   │   ├── Analytics.jsx
│   │   ├── Customers.jsx
│   │   ├── Settings.jsx
│   │   ├── Transactions.jsx
│   │   └── Transactions.test.jsx
│   ├── test/
│   │   └── setup.js
│   ├── utils/
│   │   ├── customerAnalytics.js
│   │   ├── customerAnalytics.test.js
│   │   ├── formatDate.js
│   │   ├── formatDate.test.js
│   │   ├── transactionAnalytics.js
│   │   └── transactionAnalytics.test.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## Getting Started

Follow these steps to clone and run FinPulse on your local machine.

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Shripad29/FinPulse
```

### 2. Navigate to the project directory

```bash
cd FinPulse
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the application.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run host` | Exposes the development server on your local network |
| `npm run build` | Generates an optimized production build |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs Oxlint checks |
| `npm test` | Runs tests in watch mode |
| `npm run test:run` | Runs the complete test suite once |

## Testing

FinPulse includes automated tests built with Vitest and React Testing Library.

The tests cover:

- Transaction and customer analytics calculations.
- Date formatting utilities.
- StatCard component rendering.
- CustomSelect interactions and keyboard navigation.
- Transaction page functionality and details drawer behavior.

**Verified test results:** 47 tests passed across 6 test files.

Run the complete test suite:

```bash
npm run test:run
```

## Data & Application Scope

FinPulse uses 1,000 locally generated transaction records to simulate a business transaction analytics platform.

- Dashboard metrics and charts are calculated from transaction data on the frontend.
- Transaction search, filtering, sorting, and pagination operate on the simulated dataset.
- Customer analytics are calculated from transaction records.
- Application preferences are persisted using browser localStorage.

**Technical scope:** This version focuses on frontend development. It does not currently integrate with a backend API, production database, authentication service, or live payment gateway.

## Future Improvements

Potential enhancements for future versions:

- Backend API and database integration.
- User authentication and protected routes.
- Role-based access control.
- Real-time transaction updates.
- AI-assisted financial insights.
- Advanced reporting and analytics.
