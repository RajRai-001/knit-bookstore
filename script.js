// =============================
// Book Data
// =============================
const books = {
  CSE: [
     { id: 1, name: 'Java 2', author: 'Watson', publisher: 'BPB Publications', price: 35.5, image: 'images/java2.jpeg' },
    { id: 2, name: 'XML Bible', author: 'Winston', publisher: 'Wiley', price: 40.5, image: 'images/XMLbible.jpeg' },
   
    
    { id: 3, name: 'HTML in 24 Hours', author: 'Sam Peter', publisher: 'Sams Publication', price: 50.0, image: 'images/HTML4.jpeg' },
    { id: 4, name: 'Artificial Intelligence: A Modern Approach', author: 'Russell & Norvig', publisher: 'Pearson', price: 63.0, image: 'images/AL.jpeg' },
    { id: 5, name: "The C++ Programming Language", author: "Bjarne Stroustrup", publisher: "Addison-Wesley", price: 80, image: "images/c++.jpeg" }
  ],
  ECE: [
    { id: 6, name: 'ECET Electronics and communication engineering', author: 'N. Dhananjaya P.srinivas DV Ramana', publisher: 'Pearson', price: 63.5, image: 'images/ECET.jpeg' },
    { id: 7, name: "The C++ Programming Language", author: "Bjarne Stroustrup", publisher: "Addison-Wesley", price: 78, image: "images/c++.jpeg" }
  ],
  EEE: [
    { id: 8, name: 'Electric Machinery', author: 'Fitzgerald', publisher: 'McGraw Hill', price: 52.0, image: 'images/EC.jpeg' },
    { id: 9, name: 'ELECTRIC MACHINERY & TRANSFORMERS ', author: 'KOSOW ', publisher: 'Pearson', price: 75.0, image: 'images/EC1.jpeg' }
  ],
  CIVIL: [
    { id: 10, name: 'Structural Analysis', author: 'Russell Hibbeler', publisher: 'Pearson', price: 58.0, image: 'images/SA.jpeg' },
     { id: 11, name: 'Civil Engineering( Conventional And Objective Type) ', author: ' R.S KHURMI r', publisher: 'S. Chand Publishing', price: 48.0, image: 'images/CV.jpeg' }
  ]
};

// =============================
// Cart Utilities
// =============================
function getCart() {
  return JSON.parse(localStorage.getItem('cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// =============================
// Add to Cart
// =============================
function addToCart(bookId, dept) {
  let cart = getCart();
  let book = books[dept].find(b => b.id === bookId);
  if (!book) return;

  const existing = cart.find(item => item.id === bookId);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...book, quantity: 1, dept });
  }

  saveCart(cart);
  alert(`"${book.name}" added to your cart!`);
}

// =============================
// Load Catalogue
// =============================
function loadCatalogue(dept = 'CSE') {
  const table = document.getElementById('catalogue-body');
  if (!table) return;
  table.innerHTML = '';

  books[dept].forEach(book => {
    table.innerHTML += `
      <tr>
        <td><img src="${book.image}" class="book-cover"></td>
        <td><strong>${book.name}</strong><br>Author: ${book.author}<br>Publisher: ${book.publisher}</td>
        <td>$${book.price.toFixed(2)}</td>
        <td><button class="add-btn" onclick="addToCart(${book.id}, '${dept}')">Add to Cart</button></td>
      </tr>`;
  });
}

// =============================
// Load Cart
// =============================
function loadCart() {
  const container = document.getElementById('cart-content');
  if (!container) return;

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = '<div class="empty-cart">🛒 Your cart is empty.</div>';
    return;
  }

  let total = 0;
  let rows = '';
  cart.forEach(item => {
    const amount = item.price * item.quantity;
    total += amount;
    rows += `
      <tr>
        <td>${item.name}</td>
        <td>$${item.price.toFixed(2)}</td>
        <td>${item.quantity}</td>
        <td>$${amount.toFixed(2)}</td>
      </tr>`;
  });

  container.innerHTML = `
    <table class="cart-table">
      <thead>
        <tr>
          <th>Book Name</th>
          <th>Price</th>
          <th>Quantity</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
        <tr class="total-row">
          <td colspan="3" style="text-align:right;"><b>Total Amount</b></td>
          <td><b>$${total.toFixed(2)}</b></td>
        </tr>
      </tbody>
    </table>

    <div style="text-align:right; margin-top:20px;">
      <button class="btn btn-reset" onclick="clearCart()">Clear Cart</button>
    </div>
  `;
}

// =============================
// Load Cart (with Quantity Controls & Remove Option)
// =============================
function loadCart() {
  const container = document.getElementById("cart-content");
  if (!container) return;

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = '<div class="empty-cart">🛒 Your cart is empty.</div>';
    return;
  }

  let total = 0;
  let rows = "";

  cart.forEach((item, index) => {
    const amount = item.price * item.quantity;
    total += amount;

    rows += `
      <tr>
        <td>${item.name}</td>
        <td>$${item.price.toFixed(2)}</td>
        <td>
          <div class="qty-controls">
            <button class="qty-btn" onclick="changeQuantity(${index}, -1)">−</button>
            <span>${item.quantity}</span>
            <button class="qty-btn" onclick="changeQuantity(${index}, 1)">+</button>
          </div>
        </td>
        <td>$${amount.toFixed(2)}</td>
        <td>
          <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
        </td>
      </tr>
    `;
  });

  container.innerHTML = `
    <table class="cart-table">
      <thead>
        <tr>
          <th>Book Name</th>
          <th>Price</th>
          <th>Quantity</th>
          <th>Amount</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
        <tr class="total-row">
          <td colspan="4" style="text-align:right;"><b>Total Amount</b></td>
          <td><b>$${total.toFixed(2)}</b></td>
        </tr>
      </tbody>
    </table>

    <div style="text-align:right; margin-top:20px;">
      <button class="btn btn-reset" onclick="clearCart()">Clear Cart</button>
    </div>
  `;
}

// =============================
// Change Quantity (+ / −)
// =============================
function changeQuantity(index, change) {
  let cart = getCart();

  if (!cart[index]) return;

  cart[index].quantity += change;

  // Prevent 0 or negative quantities
  if (cart[index].quantity <= 0) {
    if (confirm(`Remove "${cart[index].name}" from your cart?`)) {
      cart.splice(index, 1);
    } else {
      cart[index].quantity = 1;
    }
  }

  saveCart(cart);
  loadCart(); // refresh view
}

// =============================
// Remove Single Book from Cart
// =============================
function removeFromCart(index) {
  let cart = getCart();

  if (!cart[index]) return;

  if (confirm(`Remove "${cart[index].name}" from your cart?`)) {
    cart.splice(index, 1);
    saveCart(cart);
    loadCart();
  }
}

// =============================
// Clear Entire Cart
// =============================
function clearCart() {
  if (confirm("Are you sure you want to clear your cart?")) {
    localStorage.removeItem("cart");
    loadCart();
  }
}



// =============================
// Registration (Save to localStorage)
// =============================
function validateRegistration(e) {
  e.preventDefault();

  const name = document.getElementById('reg-name').value.trim();
  const password = document.getElementById('reg-password').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const phone = document.getElementById('reg-phone').value.trim();

  if (!/^[A-Za-z\s]+$/.test(name)) return alert('Name must only contain letters.');
  if (password.length < 6) return alert('Password must be at least 6 characters.');
  if (!/^[\w._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)) return alert('Invalid email address.');
  if (!/^\d{10}$/.test(phone)) return alert('Phone number must be exactly 10 digits.');

  const user = { username: name, email, password };
  localStorage.setItem('registeredUser', JSON.stringify(user));

  alert('✅ Registration successful! You can now log in.');
  window.location.href = 'login.html';
  return false;
}

// =============================
// Login (Checks localStorage)
// =============================
function validateLogin(e) {
  e.preventDefault();

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  if (!username || !password) {
    alert('⚠️ Please fill in both fields.');
    return false;
  }

  const savedUser = localStorage.getItem('registeredUser');
  if (!savedUser) {
    alert('❌ No user found. Please register first.');
    return false;
  }

  const user = JSON.parse(savedUser);
  if (user.username === username && user.password === password) {
    alert(`✅ Welcome back, ${username}!`);
    window.location.href = 'index.html';
  } else {
    alert('❌ Invalid username or password.');
  }

  return false;
}

// =============================
// Department Click Handlers
// =============================
document.addEventListener('DOMContentLoaded', () => {
  // Load CSE by default if catalogue exists
  if (document.getElementById('catalogue-body')) loadCatalogue('CSE');
  if (document.getElementById('cart-content')) loadCart();

  // Handle department sidebar clicks
  document.querySelectorAll('.dept-link').forEach(link => {
    link.addEventListener('click', (e) => {
      const dept = e.target.getAttribute('data-dept');
      document.querySelectorAll('.dept-link').forEach(l => l.classList.remove('active'));
      e.target.classList.add('active');
      loadCatalogue(dept);
    });
  });
});
