// SpendWise - Student Expense Tracker
// Written with basic beginner-friendly JavaScript (functions, for loops, if/else, LocalStorage)

// 1. Set today's date on the Dashboard and date inputs
let todayDate = new Date().toISOString().slice(0, 10);
document.getElementById("today-date").textContent = todayDate;
document.getElementById("exp-date").value = todayDate;
document.getElementById("inc-date").value = todayDate;
document.getElementById("bill-date").value = todayDate;

// 2. Light / Dark Theme Toggle
let savedTheme = localStorage.getItem("swTheme");
if (savedTheme === "dark") {
    document.body.classList.add("dark");
    document.getElementById("theme-btn").textContent = "☀ Light";
}

document.getElementById("theme-btn").addEventListener("click", function () {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        localStorage.setItem("swTheme", "dark");
        this.textContent = "☀ Light";
    } else {
        localStorage.setItem("swTheme", "light");
        this.textContent = "☾ Dark";
    }
});

// 3. Switch between sidebar tabs
function showView(viewName) {
    let allButtons = document.querySelectorAll(".nav-link");
    for (let i = 0; i < allButtons.length; i++) {
        allButtons[i].classList.remove("active");
    }

    let allViews = document.querySelectorAll(".view");
    for (let i = 0; i < allViews.length; i++) {
        allViews[i].classList.remove("active");
    }

    let activeButton = document.querySelector('.nav-link[data-view="' + viewName + '"]');
    let activeView = document.getElementById(viewName);

    if (activeButton && activeView) {
        activeButton.classList.add("active");
        activeView.classList.add("active");
        document.getElementById("page-heading").textContent = activeButton.textContent.trim();
        document.getElementById("current-page").textContent = activeButton.textContent.trim();
    }

    document.getElementById("sidebar").classList.remove("open");
}

let navButtons = document.querySelectorAll(".nav-link");
for (let i = 0; i < navButtons.length; i++) {
    navButtons[i].addEventListener("click", function () {
        showView(this.getAttribute("data-view"));
    });
}

let goButtons = document.querySelectorAll("[data-go]");
for (let i = 0; i < goButtons.length; i++) {
    goButtons[i].addEventListener("click", function () {
        showView(this.getAttribute("data-go"));
    });
}

document.getElementById("menu-toggle").addEventListener("click", function () {
    document.getElementById("sidebar").classList.toggle("open");
});

// 4. Load saved data from LocalStorage (or starter sample data)
function getDefaultExpenses() {
    return [
        { id: 1, title: "Hostel Mess Fee", amount: 3200, category: "Hostel/Rent", payment: "UPI", date: todayDate, notes: "Monthly mess bill" },
        { id: 2, title: "Textbooks", amount: 850, category: "Education", payment: "UPI", date: todayDate, notes: "Semester books" },
        { id: 3, title: "Campus Canteen Lunch", amount: 120, category: "Food", payment: "Cash", date: todayDate, notes: "Lunch with friends" }
    ];
}

function getDefaultIncomes() {
    return [
        { id: 10, title: "Parents Allowance", category: "Parents", amount: 7000, date: todayDate },
        { id: 11, title: "Pocket Money", category: "Pocket Money", amount: 1500, date: todayDate }
    ];
}

function getDefaultGoals() {
    return [
        { id: 20, name: "New Laptop", target: 5000, saved: 2500 }
    ];
}

function getDefaultBills() {
    return [
        { id: 30, title: "Hostel Wi-Fi Bill", amount: 499, dueDate: todayDate },
        { id: 31, title: "College Bus Pass", amount: 450, dueDate: todayDate }
    ];
}

let expenses = JSON.parse(localStorage.getItem("swExpenses"));
if (!expenses) expenses = getDefaultExpenses();

let incomes = JSON.parse(localStorage.getItem("swIncomes"));
if (!incomes) incomes = getDefaultIncomes();

let goals = JSON.parse(localStorage.getItem("swGoals"));
if (!goals) goals = getDefaultGoals();

let bills = JSON.parse(localStorage.getItem("swBills"));
if (!bills) bills = getDefaultBills();

let budget = Number(localStorage.getItem("swBudget"));
if (!budget) budget = 8000;

let editIndex = -1;

function saveData() {
    localStorage.setItem("swExpenses", JSON.stringify(expenses));
    localStorage.setItem("swIncomes", JSON.stringify(incomes));
    localStorage.setItem("swGoals", JSON.stringify(goals));
    localStorage.setItem("swBills", JSON.stringify(bills));
    localStorage.setItem("swBudget", budget);
}

// Reset Starter Sample Data button
document.getElementById("reset-demo-btn").addEventListener("click", function () {
    let ok = confirm("Reset all records back to sample student data?");
    if (ok) {
        expenses = getDefaultExpenses();
        incomes = getDefaultIncomes();
        goals = getDefaultGoals();
        bills = getDefaultBills();
        budget = 8000;
        saveData();
        renderAll();
    }
});

// 5. Expenses (Add, Quick Presets, Edit, Delete, Sort, Export CSV)
let expenseFormCard = document.getElementById("expense-form-card");
let expenseForm = document.getElementById("expense-form");

document.getElementById("add-expense-btn").addEventListener("click", function () {
    editIndex = -1;
    expenseForm.reset();
    document.getElementById("exp-date").value = todayDate;
    document.getElementById("expense-form-title").textContent = "Add New Expense";
    expenseFormCard.classList.add("show");
});

function closeExpenseForm() {
    expenseFormCard.classList.remove("show");
    expenseForm.reset();
    editIndex = -1;
}

document.getElementById("close-expense-form").addEventListener("click", closeExpenseForm);
document.getElementById("cancel-expense-form").addEventListener("click", closeExpenseForm);

// Quick 1-click preset buttons
let presetButtons = document.querySelectorAll(".preset-btn");
for (let i = 0; i < presetButtons.length; i++) {
    presetButtons[i].addEventListener("click", function () {
        let parts = this.getAttribute("data-preset").split("|");
        document.getElementById("exp-title").value = parts[0];
        document.getElementById("exp-amount").value = parts[1];
        document.getElementById("exp-category").value = parts[2];
        document.getElementById("exp-payment").value = parts[3];
    });
}

expenseForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let title = document.getElementById("exp-title").value.trim();
    let amount = Number(document.getElementById("exp-amount").value);
    let category = document.getElementById("exp-category").value;
    let payment = document.getElementById("exp-payment").value;
    let date = document.getElementById("exp-date").value;
    let notes = document.getElementById("exp-notes").value.trim();

    if (title === "" || amount <= 0) {
        alert("Please enter a valid expense title and amount.");
        return;
    }

    let newExpense = {
        id: Date.now(),
        title: title,
        amount: amount,
        category: category,
        payment: payment,
        date: date,
        notes: notes
    };

    if (editIndex >= 0) {
        expenses[editIndex] = newExpense;
    } else {
        expenses.unshift(newExpense);
    }

    saveData();
    closeExpenseForm();
    renderAll();
});

function editExpense(index) {
    editIndex = index;
    let item = expenses[index];
    document.getElementById("expense-form-title").textContent = "Edit Expense";
    document.getElementById("exp-title").value = item.title;
    document.getElementById("exp-amount").value = item.amount;
    document.getElementById("exp-category").value = item.category;
    document.getElementById("exp-payment").value = item.payment;
    document.getElementById("exp-date").value = item.date;
    document.getElementById("exp-notes").value = item.notes || "";
    expenseFormCard.classList.add("show");
}

function deleteExpense(index) {
    let ok = confirm("Are you sure you want to delete this expense?");
    if (ok) {
        expenses.splice(index, 1);
        saveData();
        renderAll();
    }
}

document.getElementById("search-expense").addEventListener("input", renderExpenses);
document.getElementById("filter-category").addEventListener("change", renderExpenses);
document.getElementById("filter-date").addEventListener("change", renderExpenses);
document.getElementById("sort-expense").addEventListener("change", renderExpenses);

document.getElementById("reset-filters-btn").addEventListener("click", function () {
    document.getElementById("search-expense").value = "";
    document.getElementById("filter-category").value = "all";
    document.getElementById("filter-date").value = "";
    document.getElementById("sort-expense").value = "newest";
    renderExpenses();
});

// Export Expenses as CSV
document.getElementById("export-csv-btn").addEventListener("click", function () {
    let csvText = "Date,Title,Category,Payment,Amount\n";
    for (let i = 0; i < expenses.length; i++) {
        let e = expenses[i];
        csvText += e.date + "," + e.title + "," + e.category + "," + e.payment + "," + e.amount + "\n";
    }
    let file = new Blob([csvText], { type: "text/csv" });
    let link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "SpendWise-Expenses.csv";
    link.click();
});

// 6. Income (Add & Delete)
document.getElementById("income-form").addEventListener("submit", function (event) {
    event.preventDefault();

    let title = document.getElementById("inc-title").value.trim();
    let category = document.getElementById("inc-category").value;
    let amount = Number(document.getElementById("inc-amount").value);
    let date = document.getElementById("inc-date").value;

    if (title === "" || amount <= 0) {
        alert("Please enter valid income details.");
        return;
    }

    incomes.unshift({
        id: Date.now(),
        title: title,
        category: category,
        amount: amount,
        date: date
    });

    event.target.reset();
    document.getElementById("inc-date").value = todayDate;
    saveData();
    renderAll();
});

function deleteIncome(index) {
    let ok = confirm("Are you sure you want to delete this income?");
    if (ok) {
        incomes.splice(index, 1);
        saveData();
        renderAll();
    }
}

// 7. Monthly Budget
document.getElementById("budget-form").addEventListener("submit", function (event) {
    event.preventDefault();
    let newBudget = Number(document.getElementById("budget-input").value);
    if (newBudget > 0) {
        budget = newBudget;
        saveData();
        renderAll();
    }
});

// 8. Savings Goals & Recurring Bill Reminders
document.getElementById("goal-form").addEventListener("submit", function (event) {
    event.preventDefault();
    let name = document.getElementById("goal-name").value.trim();
    let target = Number(document.getElementById("goal-target").value);
    let saved = Number(document.getElementById("goal-saved").value);

    if (name === "" || target <= 0) {
        alert("Please enter a valid goal name and target.");
        return;
    }

    goals.push({
        id: Date.now(),
        name: name,
        target: target,
        saved: saved
    });

    event.target.reset();
    saveData();
    renderAll();
});

function addGoalMoney(index) {
    goals[index].saved = goals[index].saved + 500;
    saveData();
    renderAll();
}

function deleteGoal(index) {
    let ok = confirm("Are you sure you want to delete this goal?");
    if (ok) {
        goals.splice(index, 1);
        saveData();
        renderAll();
    }
}

document.getElementById("bill-form").addEventListener("submit", function (event) {
    event.preventDefault();
    let title = document.getElementById("bill-title").value.trim();
    let amount = Number(document.getElementById("bill-amount").value);
    let dueDate = document.getElementById("bill-date").value;

    if (title === "" || amount <= 0) {
        alert("Please enter a valid bill name and amount.");
        return;
    }

    bills.push({
        id: Date.now(),
        title: title,
        amount: amount,
        dueDate: dueDate
    });

    event.target.reset();
    document.getElementById("bill-date").value = todayDate;
    saveData();
    renderAll();
});

function payBill(index) {
    let bill = bills[index];
    expenses.unshift({
        id: Date.now(),
        title: bill.title,
        amount: bill.amount,
        category: "Hostel/Rent",
        payment: "UPI",
        date: todayDate,
        notes: "Paid recurring bill"
    });
    saveData();
    renderAll();
    alert('Logged "' + bill.title + '" (₹' + bill.amount + ") to Expenses!");
}

function deleteBill(index) {
    let ok = confirm("Delete this bill reminder?");
    if (ok) {
        bills.splice(index, 1);
        saveData();
        renderAll();
    }
}

// 9. Render Functions (Update All HTML Views)
function renderExpenses() {
    let searchText = document.getElementById("search-expense").value.toLowerCase();
    let selectedCategory = document.getElementById("filter-category").value;
    let selectedDate = document.getElementById("filter-date").value;
    let sortType = document.getElementById("sort-expense").value;

    // Build a temporary list of matching indexes so Edit/Delete keep working
    let matchedIndexes = [];
    for (let i = 0; i < expenses.length; i++) {
        let item = expenses[i];
        if (selectedCategory !== "all" && item.category !== selectedCategory) continue;
        if (selectedDate !== "" && item.date !== selectedDate) continue;
        if (searchText !== "" && item.title.toLowerCase().indexOf(searchText) === -1) continue;
        matchedIndexes.push(i);
    }

    // Simple bubble sort when user chooses Highest or Lowest amount
    if (sortType === "highest" || sortType === "lowest") {
        for (let a = 0; a < matchedIndexes.length; a++) {
            for (let b = a + 1; b < matchedIndexes.length; b++) {
                let amtA = expenses[matchedIndexes[a]].amount;
                let amtB = expenses[matchedIndexes[b]].amount;
                let shouldSwap = false;
                if (sortType === "highest" && amtB > amtA) shouldSwap = true;
                if (sortType === "lowest" && amtB < amtA) shouldSwap = true;
                if (shouldSwap) {
                    let temp = matchedIndexes[a];
                    matchedIndexes[a] = matchedIndexes[b];
                    matchedIndexes[b] = temp;
                }
            }
        }
    }

    let cardsHTML = "";
    for (let k = 0; k < matchedIndexes.length; k++) {
        let idx = matchedIndexes[k];
        let item = expenses[idx];
        let noteHTML = "";
        if (item.notes) {
            noteHTML = '<p style="font-size: 12px; color: var(--muted);">' + item.notes + "</p>";
        }

        cardsHTML +=
            '<div class="item-card">' +
            '  <div class="item-top">' +
            "    <h4>" + item.title + "</h4>" +
            '    <span class="badge">' + item.category + "</span>" +
            "  </div>" +
            '  <strong style="font-size: 20px;">₹' + item.amount + "</strong>" +
            '  <p style="font-size: 12px; color: var(--muted);">' + item.date + " • " + item.payment + "</p>" +
            noteHTML +
            '  <div class="card-actions">' +
            '    <button type="button" class="edit-btn" onclick="editExpense(' + idx + ')">Edit</button>' +
            '    <button type="button" class="delete-btn" onclick="deleteExpense(' + idx + ')">Delete</button>' +
            "  </div>" +
            "</div>";
    }

    if (cardsHTML === "") {
        cardsHTML = '<div class="empty-state">No expenses found.</div>';
    }
    document.getElementById("expense-grid").innerHTML = cardsHTML;
}

function updateAlertBox(boxId, percent) {
    let box = document.getElementById(boxId);
    if (percent > 100) {
        box.className = "alert-banner alert-danger";
        box.textContent = "Alert: Monthly budget exceeded!";
    } else if (percent >= 75) {
        box.className = "alert-banner alert-warning";
        box.textContent = "Warning: You have used " + percent + "% of your monthly budget!";
    } else {
        box.className = "alert-banner hidden";
    }
}

function renderAll() {
    let totalSpent = 0;
    for (let i = 0; i < expenses.length; i++) {
        totalSpent = totalSpent + Number(expenses[i].amount);
    }

    let totalIncome = 0;
    for (let i = 0; i < incomes.length; i++) {
        totalIncome = totalIncome + Number(incomes[i].amount);
    }

    let balance = totalIncome - totalSpent;
    let remaining = budget - totalSpent;
    let percent = Math.round((totalSpent / budget) * 100);

    document.getElementById("stat-balance").textContent = "₹" + balance;
    document.getElementById("stat-income").textContent = "₹" + totalIncome;
    document.getElementById("stat-spent").textContent = "₹" + totalSpent;
    document.getElementById("stat-spent-pct").textContent = percent + "% of budget";
    document.getElementById("stat-budget").textContent = "₹" + budget;
    document.getElementById("stat-remaining").textContent = "₹" + remaining + " remaining";
    document.getElementById("dash-budget-pct").textContent = percent + "%";
    document.getElementById("budget-input").value = budget;
    document.getElementById("budget-summary-text").textContent = "₹" + totalSpent + " spent of ₹" + budget + " (" + percent + "%)";

    let barWidth = percent;
    if (barWidth > 100) barWidth = 100;

    let barClass = "progress-fill";
    if (percent > 100) barClass = "progress-fill danger";
    else if (percent >= 75) barClass = "progress-fill warning";

    document.getElementById("dash-budget-bar").style.width = barWidth + "%";
    document.getElementById("dash-budget-bar").className = barClass;
    document.getElementById("budget-bar").style.width = barWidth + "%";
    document.getElementById("budget-bar").className = barClass;

    updateAlertBox("dashboard-alert", percent);
    updateAlertBox("budget-alert", percent);

    // Recent Expenses
    let recentHTML = "";
    for (let i = 0; i < expenses.length && i < 4; i++) {
        let e = expenses[i];
        recentHTML +=
            '<div class="record-item">' +
            "  <div><h4>" + e.title + "</h4><p>" + e.category + " • " + e.date + "</p></div>" +
            '  <strong style="color:#dc2626;">-₹' + e.amount + "</strong>" +
            "</div>";
    }
    if (recentHTML === "") recentHTML = '<div class="empty-state">No expenses added yet.</div>';
    document.getElementById("dashboard-expenses").innerHTML = recentHTML;

    // Income History
    let incomeHTML = "";
    for (let i = 0; i < incomes.length; i++) {
        let inc = incomes[i];
        incomeHTML +=
            '<div class="record-item">' +
            "  <div><h4>" + inc.title + "</h4><p>" + inc.category + " • " + inc.date + "</p></div>" +
            '  <div><strong style="color:#16a34a;margin-right:10px;">+₹' + inc.amount + "</strong>" +
            '  <button type="button" class="delete-btn" onclick="deleteIncome(' + i + ')">Delete</button></div>' +
            "</div>";
    }
    document.getElementById("income-list").innerHTML = incomeHTML;

    // Category Breakdown with Visual Percentage Bars
    let categories = ["Food", "Transportation", "Shopping", "Education", "Entertainment", "Hostel/Rent", "Other"];
    let topCategory = "None";
    let topAmount = 0;
    let categoryHTML = "";

    for (let i = 0; i < categories.length; i++) {
        let catName = categories[i];
        let catSum = 0;
        for (let j = 0; j < expenses.length; j++) {
            if (expenses[j].category === catName) {
                catSum = catSum + Number(expenses[j].amount);
            }
        }
        if (catSum > topAmount) {
            topAmount = catSum;
            topCategory = catName;
        }
        let catPercent = 0;
        if (totalSpent > 0) catPercent = Math.round((catSum / totalSpent) * 100);

        categoryHTML +=
            '<div class="cat-bar-row">' +
            '  <div class="progress-top"><strong>' + catName + "</strong><span>₹" + catSum + " (" + catPercent + "%)</span></div>" +
            '  <div class="progress-track"><div class="progress-fill" style="width:' + catPercent + '%"></div></div>' +
            "</div>";
    }
    document.getElementById("category-breakdown").innerHTML = categoryHTML;

    // Payment Mode Summary (UPI / Cash / Card)
    let modes = ["UPI", "Cash", "Card"];
    let paymentHTML = "";
    for (let i = 0; i < modes.length; i++) {
        let modeSum = 0;
        for (let j = 0; j < expenses.length; j++) {
            if (expenses[j].payment === modes[i]) {
                modeSum = modeSum + Number(expenses[j].amount);
            }
        }
        paymentHTML += '<div class="record-item"><h4>' + modes[i] + "</h4><strong>₹" + modeSum + "</strong></div>";
    }
    document.getElementById("payment-summary").innerHTML = paymentHTML;

    document.getElementById("dashboard-tip").innerHTML = "<strong>💡 Top Spending:</strong> " + topCategory + " (₹" + topAmount + ")";
    document.getElementById("habits-summary").innerHTML =
        '<div class="record-item"><h4>Highest Category</h4><strong>' + topCategory + " (₹" + topAmount + ")</strong></div>" +
        '<div class="record-item"><h4>Total Transactions</h4><strong>' + expenses.length + "</strong></div>" +
        '<div class="record-item"><h4>Monthly Savings</h4><strong>₹' + balance + "</strong></div>";

    // Goals
    if (goals.length > 0) {
        let firstPct = Math.round((goals[0].saved / goals[0].target) * 100);
        document.getElementById("dashboard-goal").innerHTML =
            '<div class="record-item"><h4>🏆 ' + goals[0].name + '</h4><span class="badge">' + firstPct + "%</span></div>";
    } else {
        document.getElementById("dashboard-goal").innerHTML = "";
    }

    let goalsHTML = "";
    for (let i = 0; i < goals.length; i++) {
        let g = goals[i];
        let gPct = Math.round((g.saved / g.target) * 100);
        if (gPct > 100) gPct = 100;
        let leftAmt = g.target - g.saved;
        if (leftAmt < 0) leftAmt = 0;

        goalsHTML +=
            '<div class="item-card">' +
            '  <div class="item-top"><h4>🏆 ' + g.name + '</h4><span class="badge">' + gPct + "%</span></div>" +
            '  <div class="progress-track"><div class="progress-fill" style="width:' + gPct + '%"></div></div>' +
            '  <p style="font-size:12px;color:var(--muted);">Saved ₹' + g.saved + " / ₹" + g.target + " (Left: ₹" + leftAmt + ")</p>" +
            '  <div class="card-actions">' +
            '    <button type="button" class="edit-btn" onclick="addGoalMoney(' + i + ')">+ ₹500</button>' +
            '    <button type="button" class="delete-btn" onclick="deleteGoal(' + i + ')">Delete</button>' +
            "  </div>" +
            "</div>";
    }
    document.getElementById("goals-grid").innerHTML = goalsHTML;

    // Recurring Bills
    let billsHTML = "";
    for (let i = 0; i < bills.length; i++) {
        let b = bills[i];
        billsHTML +=
            '<div class="item-card">' +
            '  <div class="item-top"><h4>🔔 ' + b.title + '</h4><span class="badge">Due ' + b.dueDate + "</span></div>" +
            '  <strong style="font-size: 20px;">₹' + b.amount + "</strong>" +
            '  <div class="card-actions">' +
            '    <button type="button" class="edit-btn" onclick="payBill(' + i + ')">Mark Paid</button>' +
            '    <button type="button" class="delete-btn" onclick="deleteBill(' + i + ')">Delete</button>' +
            "  </div>" +
            "</div>";
    }
    document.getElementById("bills-grid").innerHTML = billsHTML;

    renderExpenses();
}

renderAll();
