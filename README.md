# Smart Expense Tracker - Code Explanation

This README provides a detailed, line-by-line explanation of every file in the Smart Expense Tracker project. The project is a web-based application built with HTML, CSS, JavaScript, and Bootstrap for tracking personal expenses. It uses localStorage for data persistence and Chart.js for visualizations.

## Project Overview

The Smart Expense Tracker is a single-page application (SPA) with multiple views:
- **Dashboard**: Overview with stats, charts, and insights
- **Add Expense**: Form to add new expenses
- **Expenses**: List and manage all expenses
- **Reports**: Visual reports and charts
- **Settings**: Theme and budget configuration

## File Explanations

### HTML Files

#### index.html (Dashboard Page)

```html
<!DOCTYPE html>
```
Declares this is an HTML5 document.

```html
<html lang="en">
```
Starts the HTML document with English language attribute.

```html
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Smart Expense Tracker - Dashboard</title>
```
Head section with character encoding, responsive viewport, and page title.

```html
    <!-- Bootstrap 5 CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <!-- Font Awesome Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <!-- Google Fonts - Poppins -->
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <!-- Chart.js -->
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <!-- Custom CSS -->
    <link rel="stylesheet" href="styles.css">
</head>
```
Links to external CSS libraries (Bootstrap, Font Awesome, Google Fonts), Chart.js library, and custom styles.

```html
<body>
    <!-- Loader -->
    <div id="loader" class="loader-container">
        <div class="loader"></div>
    </div>
```
Loading spinner shown while page initializes.

```html
    <!-- Sidebar -->
    <nav class="sidebar" id="sidebar">
        <div class="sidebar-header">
            <h4><i class="fas fa-wallet me-2"></i>Smart Expense</h4>
        </div>
        <ul class="sidebar-menu">
            <li class="active">
                <a href="index.html">
                    <i class="fas fa-tachometer-alt"></i>
                    <span>Dashboard</span>
                </a>
            </li>
            <li>
                <a href="add-expense.html">
                    <i class="fas fa-plus-circle"></i>
                    <span>Add Expense</span>
                </a>
            </li>
            <li>
                <a href="expenses.html">
                    <i class="fas fa-list"></i>
                    <span>Expenses</span>
                </a>
            </li>
            <li>
                <a href="reports.html">
                    <i class="fas fa-chart-bar"></i>
                    <span>Reports</span>
                </a>
            </li>
            <li>
                <a href="settings.html">
                    <i class="fas fa-cog"></i>
                    <span>Settings</span>
                </a>
            </li>
        </ul>
    </nav>
```
Navigation sidebar with menu items for different pages. "Dashboard" is marked as active.

```html
    <!-- Main Content -->
    <div class="main-content">
        <!-- Header -->
        <header class="header">
            <div class="d-flex justify-content-between align-items-center">
                <div class="d-flex align-items-center">
                    <button class="btn btn-link sidebar-toggle d-lg-none" id="sidebarToggle">
                        <i class="fas fa-bars"></i>
                    </button>
                    <h2 class="mb-0">Smart Expense Tracker</h2>
                </div>
                <div class="theme-toggle">
                    <span class="me-2">Dark Mode</span>
                    <div class="form-check form-switch">
                        <input class="form-check-input" type="checkbox" id="themeToggle">
                    </div>
                </div>
            </div>
        </header>
```
Main content area with header containing page title and dark mode toggle.

```html
        <!-- Dashboard Content -->
        <div class="container-fluid p-5">
            <!-- Stats Cards Row -->
            <div class="row mb-4">
                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="glass-card stats-card">
                        <div class="card-body">
                            <h3 class="stats-number" id="totalSpent">₹12,450</h3>
                            <p class="stats-label">Total Spent</p>
                        </div>
                    </div>
                </div>
                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="glass-card stats-card">
                        <div class="card-body">
                            <h3 class="stats-number" id="totalCategories">5</h3>
                            <p class="stats-label">Total Categories</p>
                        </div>
                    </div>
                </div>
                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="glass-card stats-card">
                        <div class="card-body">
                            <h3 class="stats-number" id="highestCategory">Food</h3>
                            <p class="stats-label">Highest Category</p>
                        </div>
                    </div>
                </div>
            </div>
```
Statistics cards showing total spent, number of categories, and highest spending category.

```html
            <!-- Smart Insight -->
            <div class="row mb-4">
                <div class="col-12">
                    <div class="glass-card insight-card">
                        <div class="card-body">
                            <div class="d-flex align-items-center">
                                <i class="fas fa-lightbulb insight-icon me-3"></i>
                                <p class="mb-0" id="smartInsight">You spent 20% more on Food this month.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
```
AI-generated insight about spending patterns.

```html
            <!-- Charts and Budget Row -->
            <div class="row mb-4">
                <div class="col-lg-8 mb-4">
                    <div class="glass-card chart-card">
                        <div class="card-body">
                            <h5 class="card-title mb-4">This Month's Expenses</h5>
                            <div class="chart-container">
                                <canvas id="expenseChart"></canvas>
                            </div>
                            <div class="chart-legend mt-3">
                                <div class="legend-item">
                                    <span class="legend-color" style="background: #8B5FBF;"></span>
                                    <span>Food</span>
                                </div>
                                <!-- ... more legend items ... -->
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-lg-4 mb-4">
                    <div class="glass-card budget-card">
                        <div class="card-body text-center">
                            <h5 class="card-title mb-4">Budget Summary</h5>
                            <div class="budget-progress">
                                <canvas id="budgetChart"></canvas>
                                <div class="budget-percentage">75%</div>
                            </div>
                            <div class="budget-info mt-3">
                                <p class="mb-2" id="budgetText">₹10,000 / ₹12,450</p>
                                <button class="btn btn-primary gradient-btn" data-bs-toggle="modal" data-bs-target="#budgetModal">
                                    Set New Budget
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
```
Charts section with expense breakdown pie chart and budget progress doughnut chart.

```html
    <!-- Budget Modal -->
    <div class="modal fade" id="budgetModal" tabindex="-1">
        <div class="modal-dialog">
            <div class="modal-content glass-modal">
                <div class="modal-header">
                    <h5 class="modal-title">Set Monthly Budget</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <form id="budgetForm">
                        <div class="mb-3">
                            <label for="budgetAmount" class="form-label">Monthly Budget Amount</label>
                            <div class="input-group">
                                <span class="input-group-text">₹</span>
                                <input type="number" class="form-control" id="budgetAmount" required>
                            </div>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                    <button type="button" class="btn btn-primary gradient-btn" id="saveBudget">Save Budget</button>
                </div>
            </div>
        </div>
    </div>
```
Modal dialog for setting monthly budget.

```html
    <!-- Toast Container -->
    <div class="toast-container position-fixed bottom-0 end-0 p-3">
        <div id="successToast" class="toast" role="alert">
            <div class="toast-header">
                <i class="fas fa-check-circle text-success me-2"></i>
                <strong class="me-auto">Success</strong>
                <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
            </div>
            <div class="toast-body">
                Budget updated successfully!
            </div>
        </div>
    </div>
```
Toast notification container for success messages.

```html
    <!-- Bootstrap 5 JS -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    <!-- Custom JS -->
    <script src="app.js"></script>
    <script src="dashboard.js"></script>
</body>
</html>
```
Loads Bootstrap JavaScript and custom JS files.

**Summary**: index.html is the dashboard page that displays an overview of expenses with statistics, charts, and insights. It serves as the main landing page and provides quick access to all app features. Key features include stats cards, smart insights, expense charts, and budget management. It connects to dashboard.js for dynamic functionality and app.js for global utilities.

#### add-expense.html (Add Expense Page)

Similar structure to index.html but with expense form instead of dashboard content.

**Key sections**:
- Quick stats showing monthly spent, today spent, budget left
- Expense form with category, amount, date, time, note fields
- Quick add buttons for common expenses
- Recent expenses list
- Success modal after adding expense

**Summary**: This page provides the interface for adding new expenses. It includes form validation, quick add shortcuts, and displays recent expenses for reference. It connects to add-expense.js for form handling and data submission.

#### expenses.html (Expenses List Page)

**Key sections**:
- Summary cards (total expenses, total amount, average expense, this month)
- Filters (category, date range, search)
- Expenses table with edit/delete actions
- Pagination for large lists
- Edit and delete modals

**Summary**: Displays all expenses in a table format with filtering and search capabilities. Allows editing and deleting expenses. Connects to expenses.js for data management and table operations.

#### reports.html (Reports Page)

**Key sections**:
- Date range filter
- Multiple charts: monthly trend (line), category comparison (bar), category share (pie)
- PDF download button

**Summary**: Provides visual reports and analytics of expense data. Uses Chart.js for various chart types and allows filtering by date range. Connects to reports.js for chart generation and PDF export.

#### settings.html (Settings Page)

**Key sections**:
- Theme toggle (light/dark mode)
- Monthly budget setting
- Data export and reset options
- About section

**Summary**: Configuration page for app settings including theme, budget, and data management. Connects to settings.js for settings persistence and actions.

### CSS File

#### styles.css

Contains all custom styling for the application.

**Key sections**:
- CSS variables for colors, fonts, spacing
- Global styles (body, html)
- Glass morphism effects (.glass-card, .glass-modal)
- Sidebar styling
- Theme variables for dark mode
- Component-specific styles (cards, buttons, forms, charts)
- Animations and transitions
- Responsive breakpoints

**Summary**: styles.css defines the visual appearance of the entire application. It implements a modern glass morphism design with dark/light theme support. Key features include responsive design, smooth animations, and consistent styling across all components.

### JavaScript Files

#### app.js (Global Application Logic)

```javascript
// Global App Configuration
const ExpenseTracker = {
    // Default categories
    categories: ['Food', 'Travel', 'Rent', 'Shopping', 'Entertainment', 'Healthcare', 'Education', 'Utilities'],

    // Initialize the application
    init() {
        this.initializeData();
        this.setupEventListeners();
        this.applyTheme();
        this.hideLoader();
    },
```
Defines the main ExpenseTracker object with default categories and initialization method.

```javascript
    // Initialize default data if not exists
    initializeData() {
        if (!localStorage.getItem('expenses')) {
            const sampleExpenses = [
                { id: 1, category: 'Food', amount: 4500, date: '2024-01-15', note: 'Groceries and dining' },
                // ... more sample data
            ];
            localStorage.setItem('expenses', JSON.stringify(sampleExpenses));
        }

        if (!localStorage.getItem('budget')) {
            localStorage.setItem('budget', JSON.stringify({ amount: 15000, month: new Date().getMonth() }));
        }

        if (!localStorage.getItem('theme')) {
            localStorage.setItem('theme', 'light');
        }
    },
```
Sets up initial data in localStorage if not present, including sample expenses, default budget, and theme.

```javascript
    // Setup global event listeners
    setupEventListeners() {
        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('change', this.toggleTheme.bind(this));
        }

        // Sidebar toggle for mobile
        const sidebarToggle = document.getElementById('sidebarToggle');
        const sidebar = document.getElementById('sidebar');
        if (sidebarToggle && sidebar) {
            sidebarToggle.addEventListener('click', () => {
                sidebar.classList.toggle('show');
            });
        }

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            // ... click outside logic
        });

        // Set active navigation
        this.setActiveNavigation();
    },
```
Sets up event listeners for theme toggle, sidebar mobile behavior, and navigation highlighting.

```javascript
    // Toggle theme
    toggleTheme() {
        const currentTheme = localStorage.getItem('theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        localStorage.setItem('theme', newTheme);
        this.applyTheme();
    },

    // Apply theme
    applyTheme() {
        const theme = localStorage.getItem('theme');
        const themeToggle = document.getElementById('themeToggle');

        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            if (themeToggle) themeToggle.checked = true;
        } else {
            document.documentElement.removeAttribute('data-theme');
            if (themeToggle) themeToggle.checked = false;
        }
    },
```
Handles theme switching between light and dark modes.

```javascript
    // Set active navigation based on current page
    setActiveNavigation() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.sidebar-menu a');

        navLinks.forEach(link => {
            // ... highlight active link
        });
    },

    // Hide loader
    hideLoader() {
        setTimeout(() => {
            const loader = document.getElementById('loader');
            if (loader) {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.display = 'none';
                }, 500);
            }
        }, 1000);
    },
```
Sets active navigation link and hides loading spinner after initialization.

```javascript
    // Utility functions
    getExpenses() {
        return JSON.parse(localStorage.getItem('expenses')) || [];
    },

    saveExpenses(expenses) {
        localStorage.setItem('expenses', JSON.stringify(expenses));
    },

    getBudget() {
        return JSON.parse(localStorage.getItem('budget')) || { amount: 15000, month: new Date().getMonth() };
    },

    saveBudget(budget) {
        localStorage.setItem('budget', JSON.stringify(budget));
    },

    // Calculate total spent
    calculateTotalSpent() {
        const expenses = this.getExpenses();
        return expenses.reduce((total, expense) => total + expense.amount, 0);
    },

    // Get category totals
    getCategoryTotals() {
        const expenses = this.getExpenses();
        const totals = {};

        expenses.forEach(expense => {
            totals[expense.category] = (totals[expense.category] || 0) + expense.amount;
        });

        return totals;
    },

    // Get highest spending category
    getHighestCategory() {
        const categoryTotals = this.getCategoryTotals();
        let highest = { category: 'None', amount: 0 };

        for (const [category, amount] of Object.entries(categoryTotals)) {
            if (amount > highest.amount) {
                highest = { category, amount };
            }
        }

        return highest.category;
    },
```
Utility functions for data management: getting/saving expenses and budget, calculating totals and category breakdowns.

```javascript
    // Show toast notification
    showToast(message, type = 'success') {
        // ... toast creation and display logic
    },

    // Format currency
    formatCurrency(amount) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0
        }).format(amount);
    },

    // Format date
    formatDate(dateString) {
        return new Date(dateString).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }
};
```
UI utility functions for notifications, currency formatting, and date formatting.

**Summary**: app.js contains the core ExpenseTracker object that manages global application state, data persistence, theme handling, and utility functions. It provides the foundation for all other JavaScript modules. Key features include localStorage management, theme switching, data calculations, and UI helpers. This file is included on every page and provides shared functionality across the entire application.

#### add-expense.js (Add Expense Page Logic)

```javascript
// Add Expense Page Functionality
const AddExpense = {
    init() {
        this.updateQuickStats();
        this.setupForm();
        this.setupQuickAdd();
        this.loadRecentExpenses();
        this.setDefaultDate();
    },
```
Initializes the add expense page by updating stats, setting up form, quick add buttons, loading recent expenses, and setting default date.

```javascript
    // Update quick stats
    updateQuickStats() {
        const expenses = ExpenseTracker.getExpenses();
        const budget = ExpenseTracker.getBudget();
        const today = new Date().toISOString().split('T')[0];
        const currentMonth = new Date().getMonth();
        
        // Calculate monthly spent
        const monthlyExpenses = expenses.filter(expense => {
            const expenseDate = new Date(expense.date);
            return expenseDate.getMonth() === currentMonth;
        });
        const monthlySpent = monthlyExpenses.reduce((total, expense) => total + expense.amount, 0);
        
        // Calculate today's spent
        const todayExpenses = expenses.filter(expense => expense.date === today);
        const todaySpent = todayExpenses.reduce((total, expense) => total + expense.amount, 0);
        
        // Calculate budget left
        const budgetLeft = Math.max(budget.amount - monthlySpent, 0);
        
        // Update UI
        document.getElementById('monthlySpent').textContent = ExpenseTracker.formatCurrency(monthlySpent);
        document.getElementById('todaySpent').textContent = ExpenseTracker.formatCurrency(todaySpent);
        document.getElementById('budgetLeft').textContent = ExpenseTracker.formatCurrency(budgetLeft);
        
        // Change color if over budget
        if (budgetLeft === 0) {
            document.getElementById('budgetLeft').style.color = '#FF6B6B';
        }
    },
```
Calculates and displays quick statistics: monthly spent, today's spent, and remaining budget.

```javascript
    // Setup expense form
    setupForm() {
        const form = document.getElementById('expenseForm');
        const clearBtn = document.getElementById('clearForm');
        
        if (form) {
            form.addEventListener('submit', this.handleFormSubmit.bind(this));
        }
        
        if (clearBtn) {
            clearBtn.addEventListener('click', this.clearForm.bind(this));
        }
        
        // Add input validation
        const amountInput = document.getElementById('expenseAmount');
        if (amountInput) {
            amountInput.addEventListener('input', this.validateAmount);
        }
    },
```
Sets up form event listeners for submission, clearing, and input validation.

```javascript
    // Handle form submission
    handleFormSubmit(e) {
        e.preventDefault();
        
        const formData = {
            category: document.getElementById('expenseCategory').value,
            amount: parseFloat(document.getElementById('expenseAmount').value),
            date: document.getElementById('expenseDate').value,
            time: document.getElementById('expenseTime').value,
            note: document.getElementById('expenseNote').value.trim()
        };
        
        // Validate form data
        if (!this.validateFormData(formData)) {
            return;
        }
        
        // Create expense object
        const expense = {
            id: Date.now(),
            category: formData.category,
            amount: formData.amount,
            date: formData.date,
            time: formData.time,
            note: formData.note || `${formData.category} expense`
        };
        
        // Save expense
        const expenses = ExpenseTracker.getExpenses();
        expenses.push(expense);
        ExpenseTracker.saveExpenses(expenses);
        
        // Show success modal
        this.showSuccessModal();
        
        // Update stats and recent expenses
        this.updateQuickStats();
        this.loadRecentExpenses();
        
        // Clear form
        this.clearForm();
    },
```
Handles form submission: validates data, creates expense object, saves to localStorage, shows success feedback, and refreshes UI.

```javascript
    // Validate form data
    validateFormData(data) {
        if (!data.category) {
            ExpenseTracker.showToast('Please select a category', 'warning');
            return false;
        }
        
        if (!data.amount || data.amount <= 0) {
            ExpenseTracker.showToast('Please enter a valid amount', 'warning');
            return false;
        }
        
        if (!data.date) {
            ExpenseTracker.showToast('Please select a date', 'warning');
            return false;
        }
        
        // Check if date is not in future
        const selectedDate = new Date(data.date);
        const today = new Date();
        today.setHours(23, 59, 59, 999);
        
        if (selectedDate > today) {
            ExpenseTracker.showToast('Date cannot be in the future', 'warning');
            return false;
        }
        
        return true;
    },
```
Validates form data: checks for required fields, valid amounts, and dates not in the future.

```javascript
    // Setup quick add buttons
    setupQuickAdd() {
        const quickAddBtns = document.querySelectorAll('.quick-add-btn');
        
        quickAddBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.dataset.category;
                const amount = btn.dataset.amount;
                
                // Fill form with quick add data
                document.getElementById('expenseCategory').value = category;
                document.getElementById('expenseAmount').value = amount;
                
                // Focus on note field
                document.getElementById('expenseNote').focus();
                
                // Add visual feedback
                btn.classList.add('btn-primary');
                btn.classList.remove('btn-outline-primary');
                
                setTimeout(() => {
                    btn.classList.remove('btn-primary');
                    btn.classList.add('btn-outline-primary');
                }, 200);
            });
        });
    },
```
Sets up quick add buttons that pre-fill the form with common expense values.

```javascript
    // Load recent expenses
    loadRecentExpenses() {
        const expenses = ExpenseTracker.getExpenses();
        const recentExpenses = expenses
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 5);
        
        const container = document.getElementById('recentExpenses');
        
        if (recentExpenses.length === 0) {
            container.innerHTML = '<p class="text-muted text-center">No recent expenses found.</p>';
            return;
        }
        
        const expensesHTML = recentExpenses.map(expense => `
            <div class="d-flex justify-content-between align-items-center py-2 border-bottom">
                <div>
                    <div class="fw-medium">${expense.category}</div>
                    <small class="expense-date">${ExpenseTracker.formatDate(expense.date)}</small>
                </div>
                <div class="text-end">
                    <div class="fw-bold">${ExpenseTracker.formatCurrency(expense.amount)}</div>
                    <small class="text-muted">${expense.note}</small>
                </div>
            </div>
        `).join('');
        
        container.innerHTML = expensesHTML;
    },
```
Loads and displays the 5 most recent expenses for quick reference.

**Summary**: add-expense.js handles all functionality for the add expense page. It manages form submission, validation, quick add buttons, recent expenses display, and quick stats. Key functions include form validation, data persistence, and UI updates. Inputs: user form data. Outputs: saved expense, UI feedback. Connects to ExpenseTracker for data operations and global utilities.

#### dashboard.js (Dashboard Page Logic)

```javascript
// Dashboard specific functionality
const Dashboard = {
    charts: {},

    init() {
        this.updateStats();
        this.generateSmartInsight();
        this.initializeCharts();
        this.setupBudgetModal();
        this.addAnimations();
    },
```
Initializes dashboard by updating stats, generating insights, setting up charts, budget modal, and animations.

```javascript
    // Update dashboard statistics
    updateStats() {
        const totalSpent = ExpenseTracker.calculateTotalSpent();
        const categoryTotals = ExpenseTracker.getCategoryTotals();
        const highestCategory = ExpenseTracker.getHighestCategory();
        
        // Update stats cards
        document.getElementById('totalSpent').textContent = ExpenseTracker.formatCurrency(totalSpent);
        document.getElementById('totalCategories').textContent = Object.keys(categoryTotals).length;
        document.getElementById('highestCategory').textContent = highestCategory;
    },
```
Updates the three main statistics cards with current data.

```javascript
    // Generate smart insights
    generateSmartInsight() {
        const expenses = ExpenseTracker.getExpenses();
        const categoryTotals = ExpenseTracker.getCategoryTotals();
        const totalSpent = ExpenseTracker.calculateTotalSpent();
        const budget = ExpenseTracker.getBudget();
        
        let insight = "Start tracking your expenses to get personalized insights!";
        
        if (expenses.length > 0) {
            const highestCategory = ExpenseTracker.getHighestCategory();
            const highestAmount = categoryTotals[highestCategory];
            const percentage = Math.round((highestAmount / totalSpent) * 100);
            
            if (totalSpent > budget.amount) {
                insight = `You've exceeded your budget by ${ExpenseTracker.formatCurrency(totalSpent - budget.amount)}. Consider reducing ${highestCategory} expenses.`;
            } else if (percentage > 40) {
                insight = `${highestCategory} accounts for ${percentage}% of your spending. Consider budgeting this category.`;
            } else if (totalSpent < budget.amount * 0.5) {
                insight = `Great job! You're only using ${Math.round((totalSpent / budget.amount) * 100)}% of your budget this month.`;
            } else {
                insight = `You're spending ${percentage}% on ${highestCategory}. Your budget utilization is ${Math.round((totalSpent / budget.amount) * 100)}%.`;
            }
        }
        
        document.getElementById('smartInsight').textContent = insight;
    },
```
Generates contextual insights based on spending patterns and budget status.

```javascript
    // Initialize charts
    initializeCharts() {
        this.initExpenseChart();
        this.initBudgetChart();
    },

    // Initialize expense pie chart
    initExpenseChart() {
        // ... Chart.js configuration for doughnut chart
    },

    // Initialize budget progress chart
    initBudgetChart() {
        // ... Chart.js configuration for budget doughnut chart
    },
```
Sets up the two main charts: expense breakdown (pie) and budget progress (doughnut).

```javascript
    // Setup budget modal
    setupBudgetModal() {
        // ... modal event listeners and budget saving logic
    },
```
Handles budget modal interactions and saving new budget amounts.

```javascript
    // Add animations to cards
    addAnimations() {
        const cards = document.querySelectorAll('.glass-card');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('fade-in');
                    }, index * 100);
                }
            });
        });

        cards.forEach(card => {
            observer.observe(card);
        });
    }
```
Adds fade-in animations to cards as they come into view.

**Summary**: dashboard.js manages the dashboard page functionality. It updates statistics, generates AI-like insights, creates charts, handles budget settings, and adds animations. Key features include dynamic stats updates, smart insights generation, Chart.js integration, and smooth UI animations. Inputs: expense data, budget data. Outputs: updated UI, charts, insights. Connects to ExpenseTracker for data and Chart.js for visualizations.

#### expenses.js (Expenses List Page Logic)

```javascript
// Expenses Page Functionality
const ExpensesPage = {
    currentPage: 1,
    itemsPerPage: 10,
    filteredExpenses: [],
    deleteExpenseId: null,

    init() {
        this.loadExpenses();
        this.updateSummary();
        this.setupFilters();
        this.setupModals();
        this.setupExport();
    },
```
Initializes expenses page with data loading, summary updates, filters, modals, and export setup.

```javascript
    // Load and display expenses
    loadExpenses() {
        const expenses = ExpenseTracker.getExpenses();
        this.filteredExpenses = [...expenses];
        this.applyFilters();
        this.renderExpenses();
        this.renderPagination();
    },

    // Update summary cards
    updateSummary() {
        // ... calculate and display summary statistics
    },

    // Setup filters and search
    setupFilters() {
        // ... event listeners for filter inputs
    },

    // Apply filters to expenses
    applyFilters() {
        // ... filter logic for category, date, search
    },

    // Render expenses table
    renderExpenses() {
        // ... generate and display expense table rows
    },

    // Render pagination
    renderPagination() {
        // ... create pagination controls
    },

    // Setup modals
    setupModals() {
        // ... event listeners for edit and delete modals
    },

    // Edit expense
    editExpense(expenseId) {
        // ... populate edit form with expense data
    },

    // Save edited expense
    saveEditedExpense() {
        // ... update expense in localStorage
    },

    // Confirm delete
    confirmDelete(expenseId) {
        // ... show delete confirmation modal
    },

    // Delete expense
    deleteExpense() {
        // ... remove expense from localStorage
    },

    // Setup export functionality
    setupExport() {
        // ... export button event listener
    },

    // Export expenses to CSV
    exportExpenses() {
        // ... generate and download CSV file
    }
```
Comprehensive expense management including CRUD operations, filtering, pagination, and data export.

**Summary**: expenses.js handles the expenses list page with full CRUD operations, filtering, search, pagination, and CSV export. Key functions include data filtering, table rendering, edit/delete operations, and data export. Inputs: expense data, filter criteria. Outputs: filtered table, CSV file. Connects to ExpenseTracker for data operations and uses localStorage for persistence.

#### reports.js (Reports Page Logic)

```javascript
// Reports specific functionality
const Reports = {
    charts: {},

    init() {
        this.setDefaultDateRange();
        this.initializeCharts();
        this.setupEventListeners();
    },
```
Initializes reports page with default date range, charts, and event listeners.

```javascript
    // Set default date range (current month)
    setDefaultDateRange() {
        // ... set start and end dates to current month
    },

    // Setup event listeners
    setupEventListeners() {
        // ... filter and download button listeners
    },

    // Get filtered expenses based on date range
    getFilteredExpenses() {
        // ... filter expenses by date range
    },

    // Initialize all charts
    initializeCharts() {
        this.initMonthlyTrendChart();
        this.initCategoryComparisonChart();
        this.initCategoryShareChart();
    },

    // Initialize monthly trend chart (Line chart)
    initMonthlyTrendChart() {
        // ... Chart.js line chart for monthly trends
    },

    // Initialize category comparison chart (Bar chart)
    initCategoryComparisonChart() {
        // ... Chart.js bar chart for category comparison
    },

    // Initialize category share chart (Pie chart)
    initCategoryShareChart() {
        // ... Chart.js pie chart for category shares
    },

    // Get monthly expense data for line chart
    getMonthlyExpenseData(expenses) {
        // ... calculate monthly totals for last 12 months
    },

    // Get category totals
    getCategoryTotals(expenses) {
        // ... calculate spending by category
    },

    // Download report as PDF
    downloadReportAsPDF() {
        // ... generate and download PDF report
    }
```
Chart generation and PDF export functionality for expense reports.

**Summary**: reports.js manages the reports page with multiple chart types and PDF export. It creates line, bar, and pie charts for expense analysis and allows date filtering. Key features include Chart.js integration, data aggregation, and PDF generation using jsPDF. Inputs: expense data, date range. Outputs: charts, PDF file. Connects to Chart.js and jsPDF libraries.

#### settings.js (Settings Page Logic)

```javascript
// Settings specific functionality
const Settings = {
    init() {
        this.loadCurrentSettings();
        this.setupEventListeners();
    },

    // Load current settings
    loadCurrentSettings() {
        // ... load and display current theme and budget
    },

    // Setup event listeners
    setupEventListeners() {
        // ... listeners for theme toggle, budget save, export, reset
    },

    // Toggle theme
    toggleTheme() {
        // ... switch between light and dark themes
    },

    // Save budget
    saveBudget() {
        // ... save new budget amount
    },

    // Export data
    exportData() {
        // ... download JSON backup of all data
    },

    // Reset all data
    resetAllData() {
        // ... clear all localStorage and reset to defaults
    }
```
Settings management including theme, budget, data export, and reset functionality.

**Summary**: settings.js handles the settings page with theme switching, budget management, data export/import, and factory reset. Key functions include theme persistence, budget updates, JSON export, and data reset. Inputs: user settings, budget amounts. Outputs: updated settings, exported data. Connects to ExpenseTracker for data operations and localStorage for persistence.

## How the Files Work Together

1. **HTML files** provide the structure and UI for each page
2. **styles.css** provides consistent styling and theming
3. **app.js** provides core functionality and utilities used by all pages
4. **Page-specific JS files** handle the unique functionality for each page
5. **Data flow**: All data is stored in localStorage via ExpenseTracker methods
6. **Navigation**: Users can switch between pages using the sidebar
7. **Responsiveness**: Bootstrap ensures the app works on all device sizes

## Key Features and Technologies

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **UI Framework**: Bootstrap 5
- **Icons**: Font Awesome
- **Charts**: Chart.js
- **PDF Export**: jsPDF
- **Data Storage**: localStorage (browser-based)
- **Design**: Glass morphism, dark/light themes
- **Responsive**: Mobile-first design

This comprehensive expense tracker provides a complete solution for personal finance management with modern web technologies.
