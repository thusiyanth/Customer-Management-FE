# Customer Management Application

This is an Angular application for managing customer data with a mock backend API.

## Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)
- Angular CLI (v20 or higher)

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Application

### Option 1: Run both servers (Recommended)

1. Start the mock backend server:
```bash
npm run server
```

2. In a new terminal, start the Angular development server:
```bash
npm start
```

3. Open your browser and navigate to `http://localhost:4200`

### Option 2: Run only the Angular server (if you have a real backend)

1. Start the Angular development server:
```bash
npm start
```

2. Open your browser and navigate to `http://localhost:4200`

## API Endpoints

The backend server provides the following endpoints at `http://localhost:1919`:

- `GET /api/v1/customers` - Get all customers
- `GET /api/v1/customers/:id` - Get a specific customer
- `POST /api/v1/customers` - Create a new customer
- `PUT /api/v1/customers/:id` - Update a customer
- `DELETE /api/v1/customers/:id` - Delete a customer

## Configuration

The application uses a proxy configuration (`proxy.conf.json`) to forward API requests from the Angular development server to the backend server. This allows you to make requests to `/api/*` from your Angular application, which will be automatically forwarded to `http://localhost:1919/api/*`.

## Troubleshooting

### PowerShell Execution Policy Error

If you encounter a PowerShell execution policy error, run:
```bash
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Port Already in Use

If port 1919 or 4200 is already in use, you can:
1. Stop the existing process using that port
2. Or modify the port in `server.js` (for backend) or `angular.json` (for frontend)

### API Connection Issues

If you're getting API connection errors:
1. Make sure the mock server is running (`npm run server`)
2. Check that the proxy configuration is correct in `angular.json`
3. Verify the API URL in `customer.service.ts` is using relative paths (`/api/v1/customers/`)

## Development

- The Angular application is located in the `src/` directory
- The mock server is in `server.js`
- Proxy configuration is in `proxy.conf.json`
- Angular configuration is in `angular.json`
