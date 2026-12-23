function escapePayment(value) {
    const span = document.createElement("span");
    span.textContent = String(value ?? "");
    return span.innerHTML;
}
// =============================
// Hotel Payment Tracker
// Lab 2 - Session Storage API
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
let payments = JSON.parse(sessionStorage.getItem("payments")) || [];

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

const lookupField = document.querySelector('input[placeholder="Search Customer..."]');
lookupField.addEventListener("input", displayPayments);
function displayPayments() {
    const term = lookupField.value.trim().toLowerCase();
    const state = document.querySelector("#paymentState").value;
    const visible = payments.filter(p => (state === "All" || p.status === state) &&
        [p.customer, p.room].some(field => String(field).toLowerCase().includes(term)));
    sortVisible(visible);
    paymentTable.innerHTML = "";

    if (visible.length === 0) {

        paymentTable.innerHTML = `
            <tr>
                <td colspan="4" class="text-center p-8 text-gray-400">
                    No payments added yet.
                </td>
            </tr>
        `;

        return;
    }

    visible.forEach(payment => {

        paymentTable.innerHTML += `
            <tr class="border-t border-[#403327]">

                <td class="p-5">${escapePayment(payment.customer)}</td>

                <td class="p-5">${escapePayment(payment.room)}</td>

                <td class="p-5">₹${escapePayment(payment.amount)}</td>

                <td class="p-5">
                    <span class="${payment.status === "Paid"
                        ? "bg-green-600"
                        : "bg-yellow-600"} px-4 py-1 rounded-full">

                        ${escapePayment(payment.status)}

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
        !Number.isFinite(Number(amount.value)) || Number(amount.value) <= 0
    ) {
        alert("Please fill all fields.");
        return;
    }

    const payment = {

        customer: customer.value,

        room: room.value,

        amount: amount.value,

        paymentDate: new Date().toLocaleDateString("sv-SE"),
        status: status.value

    };

    const next = [...payments, payment];
    try {
        sessionStorage.setItem("payments", JSON.stringify(next));
    } catch {
        alert("Storage unavailable. Payment was not saved.");
        return;
    }
    payments = next;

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
function sortVisible(list) {
    const order = document.querySelector("#sortBy").value;
    if (order === "guest") list.sort((a,b) => String(a.customer).localeCompare(String(b.customer)));
    else if (order === "amount") list.sort((a,b) => Number(b.amount) - Number(a.amount));
    else list.sort((a,b) => String(b.paymentDate || "").localeCompare(String(a.paymentDate || "")));
}
document.querySelector("#sortBy").addEventListener("change", () => displayPayments());
document.querySelector("#paidOn")?.addEventListener("change", () => displayPayments());
document.querySelector("#paymentState").addEventListener("change", event => {
    displayPayments();
});
