document.addEventListener("DOMContentLoaded", () => {
  const expenseForm = document.getElementById("expense-form");
  const expenseNameInput = document.getElementById("expense-name");
  const expenseAmountInput = document.getElementById("expense-amount");
  const expenseListDisplay = document.getElementById("expense-list");
  const total = document.getElementById("total");
  const totalAmountDisplay = document.getElementById("total-amount");

  const expenses = JSON.parse(localStorage.getItem("expenses")) || [];
  let totalPrice = calculateExpenses();

  expenses.forEach((expense) => renderExpenses(expense));
  updateTotal();

  expenseForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const expenseName = expenseNameInput.value.trim();
    const expenseAmount = parseFloat(expenseAmountInput.value.trim());
    if (expenseName !== "" && !isNaN(expenseAmount) && expenseAmount > 0) {
      const newExpense = {
        id: Date.now(),
        name: expenseName,
        amount: expenseAmount,
      };
      expenses.push(newExpense);
      renderExpenses(newExpense);
      saveExpenses();
      updateTotal();

      //clear input
      expenseNameInput.value = "";
      expenseAmountInput.value = "";
    }
  });
  function calculateExpenses() {
    // let totalPrice = 0;
    // expenses.forEach((item) => {
    //   totalPrice += item.amount;
    // });

    // return totalPrice;

    return expenses.reduce((acc, expense) => acc + expense.amount, 0);
  }

  function updateTotal() {
    totalPrice = calculateExpenses();
    totalAmountDisplay.textContent = totalPrice.toFixed(2);
  }

  function renderExpenses(expense) {
    const li = document.createElement("li");
    li.setAttribute("data-id", expense.id);
    li.innerHTML = `
    <span>${expense.name} - $${expense.amount}</span>
    <button>Delete</button>`;
    expenseListDisplay.appendChild(li);

    //to delete it
    li.querySelector("button").addEventListener("click", () => {
      const index = expenses.findIndex((e) => e.id === expense.id);

      if (index !== -1) {
        expenses.splice(index, 1); //remove the expense from expenses array
        li.remove(); //removes li from html
      }

      updateTotal();
      saveExpenses();
    });
  }

  function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }
});
