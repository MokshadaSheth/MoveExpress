// Toast notification function
function showToast(message, type = 'success', duration = 3000) {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease forwards';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, duration);
}

// Show error messages under form fields
function showFieldError(fieldElement, message) {
  if (!fieldElement) return;
  
  fieldElement.classList.add('error');
  let errorElement = fieldElement.parentElement.querySelector('.error-message');
  
  if (!errorElement) {
    errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    fieldElement.parentElement.appendChild(errorElement);
  }
  
  errorElement.textContent = message;
  errorElement.classList.add('show');
}

// Clear error messages from form fields
function clearFieldError(fieldElement) {
  if (!fieldElement) return;
  
  fieldElement.classList.remove('error');
  const errorElement = fieldElement.parentElement.querySelector('.error-message');
  
  if (errorElement) {
    errorElement.classList.remove('show');
  }
}

// Clear all errors in a form
function clearAllErrors(formElement) {
  const allFields = formElement.querySelectorAll('input, select, textarea');
  allFields.forEach(field => clearFieldError(field));
}

// Add slideOut animation
const style = document.createElement('style');
style.textContent = `
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Initialize date picker minimum date (today)
document.addEventListener('DOMContentLoaded', () => {
  const dateInputs = document.querySelectorAll('input[type="date"]');
  dateInputs.forEach(input => {
    const today = new Date().toISOString().split('T')[0];
    input.min = today;
  });
});
