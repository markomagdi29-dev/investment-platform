let balance = 0;
let historyDiv = null;

window.onload = () => {
  historyDiv = document.getElementById("history");
  updateBalance();
};

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");
}

function updateBalance() {
  document.getElementById("balance").textContent = balance;
}

function deposit() {
  balance += 100;
  updateBalance();
  addHistory("تم إيداع 100 جنيه");
}

function invest() {
  if (balance >= 50) {
    balance -= 50;
    updateBalance();
    addHistory("تم استثمار 50 جنيه");
  } else {
    addHistory("الرصيد غير كافي للاستثمار");
  }
}

function addHistory(msg) {
  const p = document.createElement("p");
  p.textContent = msg;
  historyDiv.prepend(p);
}