# FinPulse — Business Transaction Analytics Dashboard

FinPulse is a frontend application for exploring business transactions and understanding payment performance. It provides a dashboard with key metrics, transaction management tools, customer analytics, and interactive charts.

I built this project using React, JavaScript, Tailwind CSS, and Recharts. It uses locally generated transaction data to demonstrate how a business analytics dashboard can handle and display financial information.

## Live Demo

**Live Application:** [https://getfinpulse.vercel.app/](https://getfinpulse.vercel.app/)

## Screenshots

### Dashboard

**Dashboard Overview**

![Dashboard Overview](public/screenshots/dashboard-overview.png)

**Revenue Trend & Transaction Volume**

![Revenue Trend and Transaction Volume](public/screenshots/dashboard-revenue-volume.png)

**Payment Status & Payment Method Distribution**

![Payment Analytics](public/screenshots/dashboard-payment-analytics.png)

### Transactions

![Transactions Page](public/screenshots/transactions.png)

### Customers

![Customers Page](public/screenshots/customers.png)

### Analytics

**Analytics Overview**

![Analytics Overview](public/screenshots/analytics-overview.png)

**Analytics Details**

![Analytics Details](public/screenshots/analytics-details.png)

### Settings

![Settings Page](public/screenshots/settings.png)

## Features

### Dashboard
- KPI cards displaying transaction and payment metrics.
- Revenue trend and transaction volume charts.
- Payment status and payment method distribution charts.
- Date filters, including custom date selection.
- Metrics and charts update according to the selected date range.

### Transaction Management
- Search by transaction ID or customer name.
- Filter by payment status and payment method.
- Sort by transaction date and amount.
- Pagination with page navigation.
- View transaction information in a details drawer.
- Export filtered and sorted transaction records to CSV.

### Customer Analytics
- Search customers by name or customer ID.
- Sort customer records.
- View customer spending and transaction metrics.
- Identify the top five customers by successful transaction value.
- Open customer details and view recent transaction history.

### Settings
- Update business profile information.
- Choose date format preferences.
- Switch between light and dark themes.
- Save preferences using browser localStorage.
- Reset application settings.

### User Interface
- Responsive layouts.
- Reusable React components.
- Custom dropdowns with keyboard navigation.
- Empty states and interactive feedback.
- Theme-aware scrollbar styling.

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Building the user interface |
| JavaScript (ES6+) | Application logic and data processing |
| Tailwind CSS v4 | Styling and responsive layouts |
| Vite | Development server and production builds |
| React Router | Client-side navigation |
| Recharts | Charts and data visualization |
| Vitest | Automated testing |
| React Testing Library | Component testing |
| User Event | Testing user interactions |
| Oxlint | Code linting |
| Git & GitHub | Version control |
| Vercel | Deployment |

## Engineering Highlights

- **Data processing:** Used JavaScript array methods to search, filter, sort, and calculate transaction metrics.
- **Component reuse:** Built reusable components for common UI elements and charts.
- **Dynamic charts:** Updated chart data based on the selected date range.
- **State management:** Used React state to manage filters, search, sorting, pagination, and UI interactions.
- **Persistent settings:** Used localStorage to save user preferences across page refreshes.
- **Routing:** Used React Router for navigation between application pages.
- **Deployment:** Configured Vercel rewrites to support direct access and refreshing of React Router routes.
- **Testing:** Added automated tests using Vitest and React Testing Library.

## Project Structure

```text
FinPulse/
├── public/
│   ├── screenshots/
│   │   ├── analytics-details.png
│   │   ├── analytics-overview.png
│   │   ├── customers.png
│   │   ├── dashboard-overview.png
│   │   ├── dashboard-payment-analytics.png
│   │   ├── dashboard-revenue-volume.png
│   │   ├── settings.png
│   │   └── transactions.png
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
├── vercel.json
└── vite.config.js
```

## Getting Started

To run FinPulse locally, follow these steps.

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Shripad29/FinPulse.git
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

Open the local URL shown in your terminal to access the application.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run host` | Exposes the development server on your local network |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build |
| `npm run lint` | Runs Oxlint checks |
| `npm test` | Runs tests in watch mode |
| `npm run test:run` | Runs all tests once |

## Testing

The project uses Vitest and React Testing Library for automated tests.

The current test suite covers:

- Transaction analytics calculations.
- Customer analytics calculations.
- Date formatting utilities.
- StatCard component rendering.
- CustomSelect interactions and keyboard navigation.
- Transaction page functionality and details drawer behavior.

**Latest verified result:** 47 tests passed across 6 test files.

To run the tests:

```bash
npm run test:run
```

## Data & Application Scope

FinPulse uses 1,000 locally generated transaction records.

The data is used to calculate dashboard metrics, display charts, manage transaction records, and generate customer analytics.

- All transaction calculations happen on the frontend.
- Search, filtering, sorting, and pagination operate on the generated dataset.
- Customer metrics are calculated from transaction records.
- Application preferences are stored in browser localStorage.

**Current limitations:** This is a frontend-focused application. It does not currently use a backend API, production database, authentication service, or live payment gateway. The transaction records are simulated and do not represent real customer or payment information.

## Deployment

The application is deployed on Vercel and connected to the GitHub repository.

**Live URL:** [https://getfinpulse.vercel.app/](https://getfinpulse.vercel.app/)

GitHub updates pushed to the connected branch trigger automatic deployments through Vercel.

A Vercel rewrite configuration is included to support direct access and page refreshes on React Router routes.

## Future Improvements

Some features I would like to explore in future versions:

- Backend API and database integration.
- User authentication and protected routes.
- Role-based access control.
- Real-time transaction updates.
- AI-assisted financial insights.
- Advanced reporting and analytics.