# E-Commerce Test Automation Framework

Playwright test automation framework for [SauceDemo](https://www.saucedemo.com/) e-commerce website.

## Features

- **Page Object Model (POM)** - Maintainable and reusable page classes
- **TypeScript** - Type safety and better IDE support
- **Parallel Execution** - Fast test runs out of the box
- **Cross-Browser Testing** - Chromium, Firefox, WebKit
- **HTML Reports** - Visual test reports with screenshots
- **CI/CD Ready** - GitHub Actions workflow included

## Project Structure

```
e-commerce-test/
├── playwright.config.ts          # Playwright configuration
├── package.json                   # Dependencies
├── tsconfig.json                  # TypeScript config
├── tests/                         # Test files
│   ├── auth.spec.ts              # Authentication tests
│   ├── products.spec.ts          # Products page tests
│   ├── cart.spec.ts              # Add to cart tests
│   ├── checkout.spec.ts          # Checkout flow tests
│   └── burger-menu.spec.ts       # Burger menu tests
├── pages/                         # Page Object Model
│   ├── base.page.ts              # Base page class
│   ├── login.page.ts             # Login page
│   ├── inventory.page.ts         # Products/Inventory page
│   ├── cart.page.ts              # Shopping cart page
│   ├── checkout-info.page.ts     # Checkout step 1
│   ├── checkout-overview.page.ts # Checkout step 2
│   ├── checkout-complete.page.ts # Order confirmation
│   └── components/
│       └── burger-menu.component.ts
├── fixtures/                      # Test fixtures & data
│   ├── test-data.ts              # Test data (users, products)
│   └── test-base.ts              # Custom test fixtures
├── utils/                         # Utilities
│   └── helpers.ts                # Helper functions
└── .github/workflows/
    └── test.yml                  # CI/CD pipeline
```

## Setup

### Option 1: Local Installation

#### Prerequisites
- Node.js 18+
- npm

#### Installation

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

### Option 2: Docker (Recommended)

#### Prerequisites
- Docker
- Docker Compose

#### Running with Docker

```bash
# Run all tests
docker compose up test

# Run smoke tests only
docker compose up test-smoke

# Run specific test file
TEST_FILE=tests/auth/login.spec.ts docker compose up test-file

# View HTML report (accessible at http://localhost:9323)
docker compose up report

# Build image without running
docker compose build
```

#### Using Makefile

```bash
# Show all available commands
make help

# Run all tests (Docker)
make test

# Run smoke tests
make test-smoke

# Run specific test file
make test-file FILE=tests/auth/login.spec.ts

# View report
make report

# Clean up
make clean
```

#### Docker Commands (without Compose)

```bash
# Build image
docker build -t ecommerce-test .

# Run all tests
docker run --rm -v $(pwd)/test-results:/app/test-results ecommerce-test

# Run specific tests
docker run --rm ecommerce-test npx playwright test tests/auth/

# Run with custom command
docker run --rm ecommerce-test npm run test:smoke
```

## Running Tests

```bash
# Run all tests
npm test

# Run tests with browser UI
npm run test:headed

# Run tests with Playwright UI
npm run test:ui

# Run tests in debug mode
npm run test:debug

# Run specific test file
npm run test:auth
npm run test:products
npm run test:cart
npm run test:checkout
npm run test:menu

# View HTML report
npm run report
```

## Test Users

| Username | Password | Behavior |
|----------|----------|----------|
| `standard_user` | `secret_sauce` | Normal user - everything works |
| `locked_out_user` | `secret_sauce` | Cannot login - error message |
| `problem_user` | `secret_sauce` | Intentional bugs |
| `performance_glitch_user` | `secret_sauce` | Slow responses |
| `error_user` | `secret_sauce` | Triggers errors |
| `visual_user` | `secret_sauce` | Visual/UI bugs |

## Test Coverage

### Authentication (8 tests)
- Login with valid credentials
- Login with locked out user
- Invalid username/password
- Empty credentials validation
- Logout functionality

### Products Page (7 tests)
- Display all products
- Product details (name, description, price, image)
- Product detail view
- Sorting (A-Z, Z-A, Price low-high, Price high-low)

### Shopping Cart (6 tests)
- Add single/multiple products
- Remove products
- Cart badge counter
- Continue shopping

### Checkout (7 tests)
- Complete checkout flow
- Form validation
- Price calculation verification
- Cancel checkout

### Burger Menu (5 tests)
- Open/close menu
- Navigation links
- Logout
- Reset app state

**Total: ~33 test cases**

## Configuration

Edit `playwright.config.ts` to customize:

- **Browsers**: Chromium, Firefox, WebKit
- **Parallel workers**: Number of parallel test runs
- **Retries**: Automatic retry on failure
- **Timeouts**: Action and navigation timeouts
- **Reporters**: HTML, JSON, list

## CI/CD

The project includes a GitHub Actions workflow that:

1. Runs on push/PR to main/master
2. Installs dependencies and browsers
3. Executes all tests
4. Uploads test reports as artifacts

## Reports

After running tests, view the HTML report:

```bash
npm run report
```

Reports are saved to `reports/html-report/`.

## Best Practices

- Uses Page Object Model for maintainability
- Fixtures for reusable test setup
- AAA pattern (Arrange-Act-Assert)
- Proper wait strategies (auto-wait)
- Meaningful test descriptions
