const form = document.getElementById("budgetForm");

const totalExpenseEl = document.getElementById("totalExpense");
const balanceEl = document.getElementById("balance");
const resultBox = document.getElementById("result");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Inputlardan qiymat olish
    const income = getValue("income");
    const food = getValue("food");
    const transport = getValue("transport");
    const utilities = getValue("utilities");
    const other = getValue("other");

    // Hisoblash
    const totalExpense = food + transport + utilities + other;
    const balance = income - totalExpense;

    // Natijani chiqarish
    totalExpenseEl.textContent = totalExpense.toLocaleString() + " so‘m";
    balanceEl.textContent = balance.toLocaleString() + " so‘m";

    // Rang berish
    if (balance < 0) {
        balanceEl.style.color = "#ff4d4d"; // qizil
    } else {
        balanceEl.style.color = "#4dff88"; // yashil
    }

    // Natija animatsiyasi
    resultBox.style.transform = "scale(1.05)";
    setTimeout(() => {
        resultBox.style.transform = "scale(1)";
    }, 200);
});

// Helper function
function getValue(id) {
    const value = document.getElementById(id).value;
    return value === "" ? 0 : Number(value);
}

const finishBtn = document.getElementById("finishDay");
const finalMessage = document.getElementById("finalMessage");

finishBtn.addEventListener("click", function () {
    const balanceText = balanceEl.textContent.replace(/[^0-9-]/g, "");
    const balance = Number(balanceText);

    if (balance === 0 && totalExpenseEl.textContent === "0 so‘m") {
        showMessage("❗ Avval hisob-kitob qiling", "#ffcc00");
        return;
    }

    if (balance < 0) {
        showMessage("❌ Bugun zarar bilan yakunlandi", "#ff4d4d");
    } else {
        showMessage("✅ Kun muvaffaqiyatli yakunlandi!", "#4dff88");
    }

    // Inputlarni tozalash
    document.getElementById("budgetForm").reset();
});

function showMessage(text, color) {
    finalMessage.textContent = text;
    finalMessage.style.color = color;
    finalMessage.classList.add("show");

    setTimeout(() => {
        finalMessage.classList.remove("show");
    }, 3000);
}
