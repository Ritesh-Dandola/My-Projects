let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateDisplay() {
    const tbody = document.querySelector("#transaction-table tbody");
    tbody.innerHTML = "";
    let income = 0, expense = 0;
    transactions.forEach((t, idx) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${t.date}</td>
            <td>${t.desc}</td>
            <td>${t.category}</td>
            <td>${t.amount.toFixed(2)}</td>
            <td>
                <button onclick="deleteTxn(${idx})" class="action-btn">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
        if (t.category === "Income") income += t.amount;
        else expense += t.amount;
    });
    document.getElementById("income").textContent = income.toFixed(2);
    document.getElementById("expense").textContent = expense.toFixed(2);
    document.getElementById("balance").textContent = (income - expense).toFixed(2);
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

document.getElementById("transaction-form").onsubmit = function(e) {
    e.preventDefault();
    const date = document.getElementById("date").value;
    const desc = document.getElementById("desc").value.trim();
    const category = document.getElementById("category").value;
    const amount = parseFloat(document.getElementById("amount").value);

    if (!date || !desc || !category || isNaN(amount) || amount <= 0) {
        document.getElementById("error").textContent = "Enter all fields with a positive amount.";
        return;
    }
    document.getElementById("error").textContent = "";

    transactions.push({ date, desc, category, amount });
    updateDisplay();
    this.reset();
};

function deleteTxn(idx) {
    transactions.splice(idx, 1);
    updateDisplay();
}

updateDisplay();
