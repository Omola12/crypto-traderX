let balance = 1000;

document.getElementById('balance')?.textContent = balance;

// Add demo funds
function addDemoFunds() {
    balance += 100;
    document.getElementById('balance').textContent = balance;
    alert("Deposited $100 demo funds!");
}

// Fake random price
function generatePrice() {
    return (20000 + Math.random() * 5000).toFixed(2);
}

setInterval(() => {
    if (document.getElementById('price')) {
        document.getElementById('price').textContent = generatePrice();
    }
}, 1000);

// Fake trades
function makeTrade(type) {
    const win = Math.random() < 0.5; // 50/50 chance
    const amount = 10;

    if (win) {
        balance += amount;
        document.getElementById('result').textContent = "You Won +$10";
    } else {
        balance -= amount;
        document.getElementById('result').textContent = "You Lost -$10";
    }

    if (document.getElementById('balance')) {
        document.getElementById('balance').textContent = balance;
    }
}function login() {
    let user = document.getElementById("username").value;
    if(user.trim() === "") return alert("Enter a username");

    localStorage.setItem("user", user);
    location.href = "dashboard.html";
}

function placeTrade(type) {
    document.getElementById("status").innerText =
        "You placed a " + type.toUpperCase() + " trade (DEMO)";
}function placeTrade() {
    alert("Contact service supprt if facing any issues.");
}// Initial user balance
let balanceUSD = 1000;
let wallet = { BTC: 0, ETH: 0, USDT: 0 };
let orders = [];

// Load coins from coins.json
let coins = [
  { symbol: "BTC", price: 60000 },
  { symbol: "ETH", price: 4000 },
  { symbol: "USDT", price: 1 }
];

// DOM elements
const balanceEl = document.getElementById('balance');
const walletEl = document.getElementById('wallet');
const ordersEl = document.getElementById('orders');

// Render wallet
function renderWallet() {
  walletEl.innerHTML = '';
  coins.forEach(c => {
    const li = document.createElement('li');
    li.textContent = `${c.symbol}: ${wallet[c.symbol]} (~$${(wallet[c.symbol]*c.price).toFixed(2)})`;
    walletEl.appendChild(li);
  });
  balanceEl.textContent = balanceUSD.toFixed(2);
}

// Render orders
function renderOrders() {
  ordersEl.innerHTML = '';
  if(orders.length === 0) ordersEl.innerHTML = '<li class="muted">No orders yet</li>';
  orders.slice().reverse().forEach(o=>{
    const li = document.createElement('li');
    li.textContent = `${o.type.toUpperCase()} ${o.symbol} $${o.amount} at $${o.price.toFixed(2)} (${o.result})`;
    ordersEl.appendChild(li);
  });
}

// Fake price update
setInterval(() => {
  coins.forEach(c => {
    const change = (Math.random()-0.5)*100; // random movement
    c.price += change;
    if(document.getElementById(`price-${c.symbol}`)) {
      document.getElementById(`price-${c.symbol}`).textContent = c.price.toFixed(2);
    }
  });
  renderWallet();
}, 1000);

// Simulated trade
function makeTrade(symbol, type, usdAmount=10) {
  const coin = coins.find(c => c.symbol === symbol);
  if(!coin) return;
  let result = Math.random() < 0.5 ? 'WIN' : 'LOSS';
  let coinAmount = usdAmount / coin.price;
  if(type === 'buy') {
    if(balanceUSD < usdAmount){ alert('Insufficient balance'); return; }
    balanceUSD -= usdAmount;
    if(result === 'WIN') wallet[symbol] += coinAmount*1.05; // gain 5%
    else wallet[symbol] += coinAmount*0.95; // lose 5%
  } else if(type === 'sell') {
    if(wallet[symbol]*coin.price < usdAmount){ alert('Not enough coins'); return; }
    if(result === 'WIN') balanceUSD += usdAmount*1.05;
    else balanceUSD += usdAmount*0.95;
    wallet[symbol] -= usdAmount/coin.price;
  }
  orders.push({symbol, type, amount: usdAmount, price: coin.price, result});
  renderOrders();
}

// Initial render
renderWallet();
renderOrders();
function copyAddress() {
    const addr = document.getElementById("wallet-address").textContent;
    navigator.clipboard.writeText(addr);
    alert("Wallet address copied!");
}

function simulateDeposit() {
    let amt = Number(document.getElementById("deposit-amount").value);

    if (!amt || amt <= 0) {
        alert("Enter a valid amount.");
        return;
    }

    balanceUSD += amt;
    renderWallet();

    document.getElementById("deposit-msg").textContent =
        `Deposit of $${amt.toFixed(2)} simulated successfully!`;
}function registerUser() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (!username || !password) {
        alert("Fill all fields");
        return;
    }

    // Save user to localStorage
    localStorage.setItem("user", JSON.stringify({ username, password }));

    // Redirect to dashboard
    window.location.href = "dashboard.html";
}function copyWallet() {
  const text = document.getElementById("wallet-address").textContent;
  navigator.clipboard.writeText(text);
  alert("Wallet address copied!");
}function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(s => s.style.display = 'none'); // hide all
    document.getElementById(sectionId).style.display = 'block'; // show selected
}function simulateDeposit() {
    const depositAmount = 100; // $100 demo funds
    balanceUSD += depositAmount; // increase user balance
    renderWallet(); // update wallet balances on dashboard

    const walletAddress = document.getElementById('wallet-address').textContent;
    document.getElementById('deposit-message').textContent = 
        `Successfully deposited $${depositAmount} to wallet ${walletAddress}!`;
}