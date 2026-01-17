// API Base URL
const API_URL = 'http://localhost:5000/api';

// Token Storage
let authToken = localStorage.getItem('authToken');
let currentUser = localStorage.getItem('currentUser');

// DOM Elements
const loginSection = document.getElementById('login-section');
const registerSection = document.getElementById('register-section');
const productsSection = document.getElementById('products-section');
const navMenu = document.getElementById('nav-menu');
const welcomeUser = document.getElementById('welcome-user');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    if (authToken) {
        showProductsSection();
    } else {
        showLoginSection();
    }

    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    // Login Form
    document.getElementById('login-form').addEventListener('submit', handleLogin);

    // Register Form
    document.getElementById('register-form').addEventListener('submit', handleRegister);

    // Show Register
    document.getElementById('show-register').addEventListener('click', (e) => {
        e.preventDefault();
        showRegisterSection();
    });

    // Show Login
    document.getElementById('show-login').addEventListener('click', (e) => {
        e.preventDefault();
        showLoginSection();
    });

    // Logout
    document.getElementById('logout-btn').addEventListener('click', handleLogout);

    // Add Product Form
    document.getElementById('add-product-form').addEventListener('submit', handleAddProduct);
}

// API Calls
async function login(username, password) {
    const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Giriş başarısız');
    }

    return await response.json();
}

async function register(username, email, password) {
    const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, email, password })
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Kayıt başarısız');
    }

    return await response.json();
}

async function getProducts() {
    const response = await fetch(`${API_URL}/products`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${authToken}`,
            'Content-Type': 'application/json'
        }
    });

    if (!response.ok) {
        if (response.status === 401) {
            handleLogout();
            throw new Error('Oturum süresi doldu. Lütfen tekrar giriş yapın.');
        }
        throw new Error('Ürünler yüklenemedi');
    }

    return await response.json();
}

async function addProduct(product) {
    const response = await fetch(`${API_URL}/products`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${authToken}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(product)
    });

    if (!response.ok) {
        if (response.status === 401) {
            handleLogout();
            throw new Error('Oturum süresi doldu. Lütfen tekrar giriş yapın.');
        }
        throw new Error('Ürün eklenemedi');
    }

    return await response.json();
}

async function deleteProduct(id) {
    const response = await fetch(`${API_URL}/products/${id}`, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${authToken}`,
            'Content-Type': 'application/json'
        }
    });

    if (!response.ok) {
        if (response.status === 401) {
            handleLogout();
            throw new Error('Oturum süresi doldu. Lütfen tekrar giriş yapın.');
        }
        throw new Error('Ürün silinemedi');
    }
}

// Event Handlers
async function handleLogin(e) {
    e.preventDefault();

    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    const errorDiv = document.getElementById('login-error');

    try {
        errorDiv.classList.remove('show');
        const data = await login(username, password);

        authToken = data.token;
        currentUser = data.username;

        localStorage.setItem('authToken', authToken);
        localStorage.setItem('currentUser', currentUser);

        showProductsSection();
    } catch (error) {
        errorDiv.textContent = error.message;
        errorDiv.classList.add('show');
    }
}

async function handleRegister(e) {
    e.preventDefault();

    const username = document.getElementById('register-username').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const errorDiv = document.getElementById('register-error');

    try {
        errorDiv.classList.remove('show');
        const data = await register(username, email, password);

        authToken = data.token;
        currentUser = data.username;

        localStorage.setItem('authToken', authToken);
        localStorage.setItem('currentUser', currentUser);

        showProductsSection();
    } catch (error) {
        errorDiv.textContent = error.message;
        errorDiv.classList.add('show');
    }
}

function handleLogout() {
    authToken = null;
    currentUser = null;
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    showLoginSection();
}

async function handleAddProduct(e) {
    e.preventDefault();

    const name = document.getElementById('product-name').value;
    const price = parseFloat(document.getElementById('product-price').value);
    const stock = parseInt(document.getElementById('product-stock').value);
    const description = document.getElementById('product-description').value;
    const errorDiv = document.getElementById('product-error');

    try {
        errorDiv.classList.remove('show');

        await addProduct({
            name,
            price,
            stock,
            description
        });

        // Form'u temizle
        e.target.reset();

        // Ürün listesini yenile
        await loadProducts();

        // Başarı mesajı göster
        showSuccessMessage('Ürün başarıyla eklendi!');
    } catch (error) {
        errorDiv.textContent = error.message;
        errorDiv.classList.add('show');
    }
}

async function handleDeleteProduct(id) {
    if (!confirm('Bu ürünü silmek istediğinizden emin misiniz?')) {
        return;
    }

    try {
        await deleteProduct(id);
        await loadProducts();
        showSuccessMessage('Ürün başarıyla silindi!');
    } catch (error) {
        alert(error.message);
    }
}

// UI Functions
function showLoginSection() {
    loginSection.style.display = 'block';
    registerSection.style.display = 'none';
    productsSection.style.display = 'none';
    navMenu.style.display = 'none';
}

function showRegisterSection() {
    loginSection.style.display = 'none';
    registerSection.style.display = 'block';
    productsSection.style.display = 'none';
    navMenu.style.display = 'none';
}

function showProductsSection() {
    loginSection.style.display = 'none';
    registerSection.style.display = 'none';
    productsSection.style.display = 'block';
    navMenu.style.display = 'flex';
    welcomeUser.textContent = `Hoş geldin, ${currentUser}!`;

    loadProducts();
}

async function loadProducts() {
    const tbody = document.getElementById('products-tbody');

    try {
        const products = await getProducts();

        if (products.length === 0) {
            tbody.innerHTML = '<tr class="empty"><td colspan="7">Henüz ürün eklenmemiş</td></tr>';
            return;
        }

        tbody.innerHTML = products.map(product => `
            <tr>
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>${product.description || '-'}</td>
                <td>${product.price.toFixed(2)} ₺</td>
                <td>${product.stock}</td>
                <td>${new Date(product.createdAt).toLocaleDateString('tr-TR')}</td>
                <td>
                    <button class="btn btn-danger" onclick="handleDeleteProduct(${product.id})">Sil</button>
                </td>
            </tr>
        `).join('');
    } catch (error) {
        tbody.innerHTML = `<tr class="empty"><td colspan="7" style="color: red;">${error.message}</td></tr>`;
    }
}

function showSuccessMessage(message) {
    const existingMessage = document.querySelector('.success-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = message;

    const productsContainer = document.querySelector('.products-container');
    productsContainer.insertBefore(successDiv, productsContainer.firstChild);

    setTimeout(() => {
        successDiv.remove();
    }, 3000);
}
