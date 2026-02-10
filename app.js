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

    // Initialize default data if not exists
    initializeData() {
        if (!localStorage.getItem('expenses')) {
            const sampleExpenses = [
                { id: 1, category: 'Food', amount: 4500, date: '2024-01-15', note: 'Groceries and dining' },
                { id: 2, category: 'Travel', amount: 2800, date: '2024-01-10', note: 'Bus fare' },
                { id: 3, category: 'Rent', amount: 3200, date: '2024-01-05', note: 'Monthly rent' },
                { id: 4, category: 'Shopping', amount: 1950, date: '2024-01-12', note: 'Clothes and accessories' }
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
            const sidebar = document.getElementById('sidebar');
            const sidebarToggle = document.getElementById('sidebarToggle');

            if (sidebar && sidebarToggle && window.innerWidth <= 991.98) {
                if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
                    sidebar.classList.remove('show');
                }
            }
        });

        // Set active navigation
        this.setActiveNavigation();
    },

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

    // Set active navigation based on current page
    setActiveNavigation() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.sidebar-menu a');

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            const listItem = link.parentElement;

            if (href === currentPage || (currentPage === '' && href === 'index.html')) {
                listItem.classList.add('active');
            } else {
                listItem.classList.remove('active');
            }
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

    // Utility functions
    getExpenses() {
        const expenses = localStorage.getItem('expenses');
        return expenses ? JSON.parse(expenses) : [];
    },

    saveExpenses(expenses) {
        localStorage.setItem('expenses', JSON.stringify(expenses));
    },

    getBudget() {
        const budget = localStorage.getItem('budget');
        return budget ? JSON.parse(budget) : { amount: 15000, month: new Date().getMonth() };
    },

    saveBudget(budget) {
        localStorage.setItem('budget', JSON.stringify(budget));
    },

    addExpense(expense) {
        const expenses = this.getExpenses();
        const newId = expenses.length > 0 ? Math.max(...expenses.map(e => e.id)) + 1 : 1;
        const newExpense = { ...expense, id: newId };
        expenses.push(newExpense);
        this.saveExpenses(expenses);
        return newExpense;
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

    // Show toast notification
    showToast(message, type = 'success') {
        const toastContainer = document.querySelector('.toast-container');
        if (!toastContainer) return;

        const toastId = 'toast-' + Date.now();
        const toastHTML = `
            <div id="${toastId}" class="toast" role="alert">
                <div class="toast-header">
                    <i class="fas fa-${type === 'success' ? 'check-circle text-success' : 'exclamation-triangle text-warning'} me-2"></i>
                    <strong class="me-auto">${type === 'success' ? 'Success' : 'Warning'}</strong>
                    <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
                </div>
                <div class="toast-body">
                    ${message}
                </div>
            </div>
        `;

        toastContainer.insertAdjacentHTML('beforeend', toastHTML);
        const toast = new bootstrap.Toast(document.getElementById(toastId));
        toast.show();

        // Remove toast element after it's hidden
        document.getElementById(toastId).addEventListener('hidden.bs.toast', function() {
            this.remove();
        });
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

