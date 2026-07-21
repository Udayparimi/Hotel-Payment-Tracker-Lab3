// =============================
// Hotel Payment Tracker
// Lab 2 - Local Storage API
// =============================

// Modal Elements
const modal = document.getElementById("paymentModal");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");
const cancelBtn = document.getElementById("cancelBtn");

// Form Elements
const customer = document.getElementById("customer");
const room = document.getElementById("room");
const amount = document.getElementById("amount");
const status = document.getElementById("status");
const saveBtn = document.getElementById("saveDraft");

// Table
const paymentTable = document.getElementById("paymentTable");

// Store all payments
let payments = JSON.parse(localStorage.getItem("payments")) || [];

// =============================
// Open Modal
// =============================

openModal.addEventListener("click", () => {
    modal.classList.remove("hidden");
});

// =============================
// Close Modal
// =============================

function hideModal() {
    modal.classList.add("hidden");
}

closeModal.addEventListener("click", hideModal);
cancelBtn.addEventListener("click", hideModal);

// =============================
// Display Payments
// =============================

function displayPayments() {

    paymentTable.innerHTML = "";

    if (payments.length === 0) {

        paymentTable.innerHTML = `
            <tr>
                <td colspan="4" class="text-center p-8 text-gray-400">
                    No payments added yet.
                </td>
            </tr>
        `;

        return;
    }

    payments.forEach(payment => {

        paymentTable.innerHTML += `
            <tr class="border-t border-[#403327]">

                <td class="p-5">${payment.customer}</td>

                <td class="p-5">${payment.room}</td>

                <td class="p-5">₹${payment.amount}</td>

                <td class="p-5">
                    <span class="${payment.status === "Paid"
                        ? "bg-green-600"
                        : "bg-yellow-600"} px-4 py-1 rounded-full">

                        ${payment.status}

                    </span>
                </td>

            </tr>
        `;
    });

}

// =============================
// Add Payment
// =============================

saveBtn.addEventListener("click", () => {

    if (
        customer.value === "" ||
        room.value === "" ||
        amount.value === ""
    ) {
        alert("Please fill all fields.");
        return;
    }

    const payment = {

        customer: customer.value,

        room: room.value,

        amount: amount.value,

        status: status.value

    };

    payments.push(payment);

    localStorage.setItem(
        "payments",
        JSON.stringify(payments)
    );

    displayPayments();

    customer.value = "";
    room.value = "";
    amount.value = "";
    status.value = "Paid";

    hideModal();

});

// =============================
// Close Modal on Outside Click
// =============================

window.addEventListener("click", (e) => {

    if (e.target === modal) {
        hideModal();
    }

});

// =============================
// Load Payments
// =============================

displayPayments();