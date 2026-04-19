// Admin Dashboard
document.addEventListener('DOMContentLoaded', () => {
  const bookingsTableBody = document.getElementById('bookingsTableBody');
  const statsContainer = document.getElementById('statsContainer');
  const searchInput = document.getElementById('searchInput');
  const filterStatus = document.getElementById('filterStatus');
  
  let allBookings = [];

  // Load initial data
  loadDashboardData();

  async function loadDashboardData() {
    try {
      // Load stats
      loadStats();
      
      // Load bookings
      loadBookings();
    } catch (error) {
      showToast('Error loading dashboard data: ' + error.message, 'error');
    }
  }

  async function loadStats() {
    try {
      const response = await api.getStats();
      
      if (response.success && response.stats) {
        const stats = response.stats;
        
        const statsHTML = `
          <div class="stat-card">
            <div class="stat-label">Total Bookings</div>
            <div class="stat-value">${stats.total_bookings || 0}</div>
          </div>
          <div class="stat-card pending">
            <div class="stat-label">Pending</div>
            <div class="stat-value">${stats.pending || 0}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Confirmed</div>
            <div class="stat-value">${stats.confirmed || 0}</div>
          </div>
          <div class="stat-card completed">
            <div class="stat-label">Completed</div>
            <div class="stat-value">${stats.completed || 0}</div>
          </div>
          <div class="stat-card revenue">
            <div class="stat-label">Total Revenue</div>
            <div class="stat-value">${validation.formatCurrency(stats.total_revenue || 0)}</div>
          </div>
        `;
        
        statsContainer.innerHTML = statsHTML;
      }
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  }

  async function loadBookings() {
    try {
      const response = await api.getAllBookings();
      
      if (response.success && response.bookings) {
        allBookings = response.bookings;
        renderBookings(allBookings);
      }
    } catch (error) {
      console.error('Error loading bookings:', error);
      bookingsTableBody.innerHTML = '<tr><td colspan="9" style="text-align: center; padding: 20px;">Error loading bookings</td></tr>';
    }
  }

  function renderBookings(bookings) {
    if (!bookings || bookings.length === 0) {
      bookingsTableBody.innerHTML = '<tr><td colspan="9" style="text-align: center; padding: 20px;">No bookings found</td></tr>';
      return;
    }

    bookingsTableBody.innerHTML = bookings.map(booking => {
      const movingDate = new Date(booking.moving_date).toLocaleDateString('en-IN');
      const createdDate = new Date(booking.created_at).toLocaleDateString('en-IN');
      
      return `
        <tr>
          <td>${booking.id}</td>
          <td>${booking.name}</td>
          <td>${validation.formatPhone(booking.phone)}</td>
          <td>${booking.pickup_location} → ${booking.drop_location}</td>
          <td>${movingDate}</td>
          <td>${booking.service_type.replace('-', ' ').toUpperCase()}</td>
          <td>${validation.formatCurrency(booking.estimated_cost)}</td>
          <td>
            <select class="status-select" data-booking-id="${booking.id}" onchange="updateStatus(${booking.id}, this.value)">
              <option value="Pending" ${booking.status === 'Pending' ? 'selected' : ''}>Pending</option>
              <option value="Confirmed" ${booking.status === 'Confirmed' ? 'selected' : ''}>Confirmed</option>
              <option value="Completed" ${booking.status === 'Completed' ? 'selected' : ''}>Completed</option>
            </select>
          </td>
          <td>
            <span class="status-badge status-${booking.status.toLowerCase()}">
              ${booking.status}
            </span>
          </td>
        </tr>
      `;
    }).join('');
  }

  // Global function for updating status
  window.updateStatus = async function(bookingId, status) {
    try {
      const response = await api.updateBookingStatus(bookingId, status);
      
      if (response.success) {
        showToast('Booking status updated successfully', 'success');
        loadDashboardData(); // Refresh data
      }
    } catch (error) {
      showToast('Error updating booking status: ' + error.message, 'error');
      loadDashboardData(); // Refresh to revert
    }
  };

  // Search functionality
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      filterBookings();
    });
  }

  // Filter functionality
  if (filterStatus) {
    filterStatus.addEventListener('change', () => {
      filterBookings();
    });
  }

  function filterBookings() {
    const searchTerm = searchInput.value.toLowerCase();
    const statusTerm = filterStatus.value;

    const filtered = allBookings.filter(booking => {
      const matchesSearch = 
        booking.name.toLowerCase().includes(searchTerm) ||
        booking.email.toLowerCase().includes(searchTerm) ||
        booking.phone.includes(searchTerm) ||
        booking.pickup_location.toLowerCase().includes(searchTerm) ||
        booking.drop_location.toLowerCase().includes(searchTerm);

      const matchesStatus = statusTerm === '' || booking.status === statusTerm;

      return matchesSearch && matchesStatus;
    });

    renderBookings(filtered);
  }
});
