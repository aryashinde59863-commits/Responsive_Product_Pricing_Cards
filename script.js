// =========================================
// DOM Element References
// =========================================
const billingToggle = document.getElementById('billing-toggle');
const monthlyLabel = document.getElementById('monthly-label');
const yearlyLabel = document.getElementById('yearly-label');
const priceAmounts = document.querySelectorAll('.amount');
const billingNotes = document.querySelectorAll('.billing-note');
const ctaButtons = document.querySelectorAll('.cta-btn');

// Toast Notification Elements
const toast = document.getElementById('selection-toast');
const toastTitle = document.getElementById('toast-title');
const toastDesc = document.getElementById('toast-desc');
const toastClose = document.getElementById('toast-close');
let toastTimeout;

// =========================================
// 1. Billing Cycle Toggle Logic (Monthly <-> Yearly)
// =========================================
function updateBillingCycle() {
    const isYearly = billingToggle.checked;

    // Update active label styling
    monthlyLabel.classList.toggle('active', !isYearly);
    yearlyLabel.classList.toggle('active', isYearly);

    // Animate & update price numbers
    priceAmounts.forEach(amountEl => {
        amountEl.classList.add('price-updating');

        setTimeout(() => {
            const newPrice = isYearly
                ? amountEl.getAttribute('data-yearly')
                : amountEl.getAttribute('data-monthly');

            amountEl.textContent = newPrice;
            amountEl.classList.remove('price-updating');
        }, 180);
    });

    // Update billing subtitle notes
    billingNotes.forEach(noteEl => {
        noteEl.textContent = isYearly
            ? noteEl.getAttribute('data-yearly')
            : noteEl.getAttribute('data-monthly');
    });
}

// Toggle event listener
billingToggle.addEventListener('change', updateBillingCycle);

// Allow clicking text labels to switch toggle
monthlyLabel.addEventListener('click', () => {
    if (billingToggle.checked) {
        billingToggle.checked = false;
        updateBillingCycle();
    }
});

yearlyLabel.addEventListener('click', () => {
    if (!billingToggle.checked) {
        billingToggle.checked = true;
        updateBillingCycle();
    }
});

// =========================================
// 2. Interactive Plan Selection Feedback
// =========================================
ctaButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const planName = btn.getAttribute('data-plan');
        const cycle = billingToggle.checked ? 'Yearly (20% OFF)' : 'Monthly';

        toastTitle.textContent = `${planName} Plan Selected!`;
        toastDesc.textContent = `Billing Cycle: ${cycle}. Ready for checkout.`;

        toast.classList.add('show');

        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    });
});

toastClose.addEventListener('click', () => {
    toast.classList.remove('show');
});
