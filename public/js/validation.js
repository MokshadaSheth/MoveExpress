// Validation utilities
const validation = {
  // Validate name
  validateName: (name) => {
    if (!name || name.trim() === '') {
      return 'Name is required';
    }
    if (name.length < 3) {
      return 'Name must be at least 3 characters';
    }
    return '';
  },

  // Validate phone
  validatePhone: (phone) => {
    if (!phone || phone.trim() === '') {
      return 'Phone number is required';
    }
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      return 'Phone must be exactly 10 digits';
    }
    return '';
  },

  // Validate email
  validateEmail: (email) => {
    if (!email || email.trim() === '') {
      return 'Email is required';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return 'Invalid email format';
    }
    return '';
  },

  // Validate location
  validateLocation: (location) => {
    if (!location || location.trim() === '') {
      return 'Location is required';
    }
    if (location.length < 3) {
      return 'Location must be at least 3 characters';
    }
    return '';
  },

  // Validate date (must be future)
  validateDate: (date) => {
    if (!date) {
      return 'Date is required';
    }
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
      return 'Moving date must be in the future';
    }
    return '';
  },

  // Validate service type
  validateServiceType: (serviceType) => {
    if (!serviceType || serviceType === '') {
      return 'Service type is required';
    }
    return '';
  },

  // Format phone for display
  formatPhone: (phone) => {
    const cleaned = phone.replace(/\D/g, '');
    return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
  },

  // Format currency
  formatCurrency: (amount) => {
    return '₹' + amount.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  }
};
