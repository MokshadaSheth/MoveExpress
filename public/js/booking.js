// Cost estimation logic
const costCalculator = {
  // Base prices
  baseFare: 500,
  
  distancePrices: {
    local: 1000,
    intercity: 3000
  },
  
  serviceTypePrices: {
    'house-shifting': 2000,
    'office-relocation': 4000,
    'vehicle-transport': 1500
  },
  
  itemsDescriptionAddOn: 500,
  itemsThreshold: 50,

  // Calculate estimated cost
  calculateCost: function(data) {
    let cost = this.baseFare;
    
    // Add service type cost
    if (data.serviceType && this.serviceTypePrices[data.serviceType]) {
      cost += this.serviceTypePrices[data.serviceType];
    }
    
    // Add distance cost
    if (data.distanceType && this.distancePrices[data.distanceType]) {
      cost += this.distancePrices[data.distanceType];
    }
    
    // Add extra cost for detailed items description
    if (data.itemsDescription && data.itemsDescription.length > this.itemsThreshold) {
      cost += this.itemsDescriptionAddOn;
    }
    
    return cost;
  },

  // Get cost breakdown
  getCostBreakdown: function(data) {
    const breakdown = {
      baseFare: this.baseFare,
      serviceType: this.serviceTypePrices[data.serviceType] || 0,
      distance: this.distancePrices[data.distanceType] || 0,
      itemsAddOn: (data.itemsDescription && data.itemsDescription.length > this.itemsThreshold) ? this.itemsDescriptionAddOn : 0
    };
    
    return breakdown;
  }
};

// Booking form handling
document.addEventListener('DOMContentLoaded', () => {
  const bookingForm = document.getElementById('bookingForm');
  const costEstimationDiv = document.getElementById('costEstimation');
  const estimatedCostSpan = document.getElementById('estimatedCost');
  const costBreakdownDiv = document.getElementById('costBreakdown');
  
  // Real-time cost calculation
  const updateCostEstimation = () => {
    const formData = {
      serviceType: document.getElementById('serviceType')?.value || '',
      distanceType: document.getElementById('distanceType')?.value || 'local',
      itemsDescription: document.getElementById('itemsDescription')?.value || ''
    };
    
    if (formData.serviceType) {
      const estimatedCost = costCalculator.calculateCost(formData);
      const breakdown = costCalculator.getCostBreakdown(formData);
      
      estimatedCostSpan.textContent = validation.formatCurrency(estimatedCost);
      
      // Show cost breakdown
      let breakdownText = 'Base: ₹' + breakdown.baseFare;
      if (breakdown.serviceType > 0) breakdownText += ' + Service: ₹' + breakdown.serviceType;
      if (breakdown.distance > 0) breakdownText += ' + Distance: ₹' + breakdown.distance;
      if (breakdown.itemsAddOn > 0) breakdownText += ' + Items: ₹' + breakdown.itemsAddOn;
      
      costBreakdownDiv.textContent = breakdownText;
      costEstimationDiv.style.display = 'block';
    } else {
      costEstimationDiv.style.display = 'none';
    }
  };

  // Add event listeners for cost calculation
  if (document.getElementById('serviceType')) {
    document.getElementById('serviceType').addEventListener('change', updateCostEstimation);
  }
  if (document.getElementById('distanceType')) {
    document.getElementById('distanceType').addEventListener('change', updateCostEstimation);
  }
  if (document.getElementById('itemsDescription')) {
    document.getElementById('itemsDescription').addEventListener('input', updateCostEstimation);
  }

  // Form validation on input
  const formFields = bookingForm?.querySelectorAll('input, select, textarea');
  formFields?.forEach(field => {
    field.addEventListener('blur', () => {
      validateField(field);
    });
    
    field.addEventListener('input', () => {
      if (field.classList.contains('error')) {
        validateField(field);
      }
    });
  });

  // Field validation
  function validateField(field) {
    let error = '';
    
    switch(field.id) {
      case 'name':
        error = validation.validateName(field.value);
        break;
      case 'phone':
        error = validation.validatePhone(field.value);
        break;
      case 'email':
        error = validation.validateEmail(field.value);
        break;
      case 'pickupLocation':
        error = validation.validateLocation(field.value);
        break;
      case 'dropLocation':
        error = validation.validateLocation(field.value);
        break;
      case 'movingDate':
        error = validation.validateDate(field.value);
        break;
      case 'serviceType':
        error = validation.validateServiceType(field.value);
        break;
    }
    
    if (error) {
      showFieldError(field, error);
    } else {
      clearFieldError(field);
    }
  }

  // Form submission
  bookingForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Clear previous errors
    clearAllErrors(bookingForm);
    
    // Validate all fields
    let hasErrors = false;
    formFields.forEach(field => {
      validateField(field);
      if (field.classList.contains('error')) {
        hasErrors = true;
      }
    });
    
    if (hasErrors) {
      showToast('Please fix all errors before submitting', 'error');
      return;
    }
    
    // Prepare booking data
    const estimatedCost = costCalculator.calculateCost({
      serviceType: document.getElementById('serviceType').value,
      distanceType: document.getElementById('distanceType').value,
      itemsDescription: document.getElementById('itemsDescription').value
    });
    
    const bookingData = {
      name: document.getElementById('name').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      email: document.getElementById('email').value.trim(),
      pickup_location: document.getElementById('pickupLocation').value.trim(),
      drop_location: document.getElementById('dropLocation').value.trim(),
      moving_date: document.getElementById('movingDate').value,
      service_type: document.getElementById('serviceType').value,
      items_description: document.getElementById('itemsDescription').value.trim(),
      estimated_cost: estimatedCost
    };
    
    // Submit booking
    const submitBtn = bookingForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="loading"></span> Submitting...';
    
    try {
      const response = await api.submitBooking(bookingData);
      
      if (response.success) {
        showToast('Booking submitted successfully! We will contact you soon.', 'success');
        bookingForm.reset();
        costEstimationDiv.style.display = 'none';
        clearAllErrors(bookingForm);
        
        // Redirect after 2 seconds
        setTimeout(() => {
          window.location.href = '/';
        }, 2000);
      }
    } catch (error) {
      showToast('Error submitting booking: ' + error.message, 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
});
