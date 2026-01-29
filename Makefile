.PHONY: help install test test-headed test-ui test-debug test-smoke test-file report clean docker-build docker-test docker-test-smoke docker-test-file docker-report docker-clean

# Default target
.DEFAULT_GOAL := help

# Colors
CYAN := \033[36m
GREEN := \033[32m
YELLOW := \033[33m
RESET := \033[0m

help: ## Show this help message
	@echo "$(CYAN)E-Commerce Test Automation$(RESET)"
	@echo ""
	@echo "$(GREEN)Local Commands:$(RESET)"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | grep -v docker | awk 'BEGIN {FS = ":.*?## "}; {printf "  $(CYAN)%-20s$(RESET) %s\n", $$1, $$2}'
	@echo ""
	@echo "$(GREEN)Docker Commands:$(RESET)"
	@grep -E '^docker-[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  $(CYAN)%-20s$(RESET) %s\n", $$1, $$2}'

# ==================== Local Commands ====================

install: ## Install dependencies and Playwright browsers
	npm install
	npx playwright install

test: ## Run all tests
	npm test

test-headed: ## Run tests with browser UI visible
	npm run test:headed

test-ui: ## Run tests with Playwright UI
	npm run test:ui

test-debug: ## Run tests in debug mode
	npm run test:debug

test-smoke: ## Run smoke tests only
	npm run test:smoke

test-file: ## Run specific test file (usage: make test-file FILE=tests/auth/login.spec.ts)
	@if [ -z "$(FILE)" ]; then \
		echo "$(YELLOW)Usage: make test-file FILE=tests/auth/login.spec.ts$(RESET)"; \
		exit 1; \
	fi
	npx playwright test $(FILE)

report: ## Open HTML test report
	npm run report

clean: ## Clean test artifacts
	rm -rf test-results playwright-report reports node_modules/.cache

# ==================== Docker Commands ====================

docker-build: ## Build Docker image
	docker compose build

docker-test: ## Run all tests in Docker
	docker compose up test

docker-test-smoke: ## Run smoke tests in Docker
	docker compose up test-smoke

docker-test-file: ## Run specific test file in Docker (usage: make docker-test-file FILE=tests/auth/login.spec.ts)
	@if [ -z "$(FILE)" ]; then \
		echo "$(YELLOW)Usage: make docker-test-file FILE=tests/auth/login.spec.ts$(RESET)"; \
		exit 1; \
	fi
	TEST_FILE=$(FILE) docker compose up test-file

docker-report: ## Serve HTML report via Docker (http://localhost:9323)
	docker compose up report

docker-clean: ## Remove Docker containers and images
	docker compose down --rmi local -v
