// Update datalists with unique values from existing clients
function updateDataLists() {
  const clients = JSON.parse(localStorage.getItem('clients') || '[]');

  // Get unique services
  const services = [...new Set(clients.map(c => c.service).filter(s => s && s.trim()))]
    .sort((a, b) => a.localeCompare(b, 'ar'));

  // Get unique payment methods
  const paymentMethods = [...new Set(clients.map(c => c.paymentMethod).filter(p => p && p.trim()))]
    .sort((a, b) => a.localeCompare(b, 'ar'));

  // Update service datalist
  const serviceList = document.getElementById('serviceList');
  if (serviceList) {
    serviceList.innerHTML = services.map(s => `<option value="${s}">`).join('');
  }

  // Update payment method datalist
  const paymentMethodList = document.getElementById('paymentMethodList');
  if (paymentMethodList) {
    paymentMethodList.innerHTML = paymentMethods.map(p => `<option value="${p}">`).join('');
  }
}

// Update lists when page loads
document.addEventListener('DOMContentLoaded', () => {
  updateDataLists();

  // Update lists when form is submitted
  const form = document.getElementById('accountForm');
  if (form) {
    form.addEventListener('submit', () => {
      setTimeout(updateDataLists, 100);
    });
  }
});

// Export for use in main app
if (typeof window !== 'undefined') {
  window.updateDataLists = updateDataLists;
}
