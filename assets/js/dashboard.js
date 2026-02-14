// Dashboard JavaScript functionality

// Initialize Charts
document.addEventListener('DOMContentLoaded', function() {
  // Revenue Chart
  const revenueCtx = document.getElementById('revenueChart');
  if (revenueCtx) {
    new Chart(revenueCtx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Revenue',
          data: [12000, 19000, 15000, 25000, 22000, 30000],
          borderColor: '#0d6efd',
          backgroundColor: 'rgba(13, 110, 253, 0.1)',
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function(value) {
                return '$' + value.toLocaleString();
              }
            }
          }
        }
      }
    });
  }

  // Category Chart
  const categoryCtx = document.getElementById('categoryChart');
  if (categoryCtx) {
    new Chart(categoryCtx, {
      type: 'doughnut',
      data: {
        labels: ['Electronics', 'Art', 'Antiques', 'Fashion', 'Other'],
        datasets: [{
          data: [30, 25, 20, 15, 10],
          backgroundColor: [
            '#0d6efd',
            '#6c757d',
            '#198754',
            '#ffc107',
            '#dc3545'
          ]
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom'
          }
        }
      }
    });
  }
});

// Sidebar navigation
document.querySelectorAll('.dashboard-sidebar .nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    
    // Remove active class from all links
    document.querySelectorAll('.dashboard-sidebar .nav-link').forEach(l => {
      l.classList.remove('active');
    });
    
    // Add active class to clicked link
    this.classList.add('active');
    
    // Load content based on clicked section
    const section = this.getAttribute('href').substring(1);
    loadDashboardSection(section);
  });
});

// Load dashboard sections dynamically
function loadDashboardSection(section) {
  const contentArea = document.querySelector('.dashboard-content .p-4');
  
  // In a real application, this would fetch data from the server
  console.log('Loading section:', section);
  
  // Show loading state
  contentArea.innerHTML = '<div class="text-center"><div class="spinner-border" role="status"></div></div>';
  
  // Simulate loading delay
  setTimeout(() => {
    switch(section) {
      case 'users':
        loadUsersSection();
        break;
      case 'orders':
        loadOrdersSection();
        break;
      case 'messages':
        loadMessagesSection();
        break;
      case 'auctions':
        loadAuctionsSection();
        break;
      case 'vendors':
        loadVendorsSection();
        break;
      case 'settings':
        loadSettingsSection();
        break;
      default:
        location.reload(); // Reload to show default analytics
    }
  }, 500);
}

// Load Users Section
function loadUsersSection() {
  const contentArea = document.querySelector('.dashboard-content .p-4');
  contentArea.innerHTML = `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>User Management</h2>
      <button class="btn btn-primary" onclick="addNewUser()">
        <i class="bi bi-plus"></i> Add User
      </button>
    </div>
    
    <div class="stats-card">
      <div class="table-responsive">
        <table class="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#001</td>
              <td>John Doe</td>
              <td>john@example.com</td>
              <td><span class="badge bg-info">Buyer</span></td>
              <td><span class="badge bg-success">Active</span></td>
              <td>
                <button class="btn btn-sm btn-outline-primary">Edit</button>
                <button class="btn btn-sm btn-outline-danger">Delete</button>
              </td>
            </tr>
            <tr>
              <td>#002</td>
              <td>Jane Smith</td>
              <td>jane@example.com</td>
              <td><span class="badge bg-warning">Vendor</span></td>
              <td><span class="badge bg-success">Active</span></td>
              <td>
                <button class="btn btn-sm btn-outline-primary">Edit</button>
                <button class="btn btn-sm btn-outline-danger">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// Load Orders Section
function loadOrdersSection() {
  const contentArea = document.querySelector('.dashboard-content .p-4');
  contentArea.innerHTML = `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Order Management</h2>
      <button class="btn btn-primary">
        <i class="bi bi-download"></i> Export Orders
      </button>
    </div>
    
    <div class="stats-card">
      <div class="table-responsive">
        <table class="table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Item</th>
              <th>Buyer</th>
              <th>Seller</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#ORD001</td>
              <td>Vintage Camera</td>
              <td>Alice Johnson</td>
              <td>John Doe</td>
              <td>$450</td>
              <td><span class="badge bg-success">Completed</span></td>
              <td>
                <button class="btn btn-sm btn-outline-primary">View</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// Load Messages Section
function loadMessagesSection() {
  const contentArea = document.querySelector('.dashboard-content .p-4');
  contentArea.innerHTML = `
    <h2 class="mb-4">Messages</h2>
    
    <div class="row">
      <div class="col-md-4">
        <div class="stats-card">
          <h5>Inbox</h5>
          <div class="list-group">
            <a href="#" class="list-group-item list-group-item-action active">
              <h6 class="mb-1">Support Request</h6>
              <p class="mb-1">Need help with my auction...</p>
              <small>2 hours ago</small>
            </a>
            <a href="#" class="list-group-item list-group-item-action">
              <h6 class="mb-1">Payment Issue</h6>
              <p class="mb-1">My payment didn't go through...</p>
              <small>5 hours ago</small>
            </a>
          </div>
        </div>
      </div>
      <div class="col-md-8">
        <div class="stats-card">
          <h5>Message Details</h5>
          <div class="border-bottom pb-3 mb-3">
            <h6>Support Request</h6>
            <small>From: user@example.com</small>
          </div>
          <p>Hello, I need help with my auction listing. The bidding seems to be stuck.</p>
          <div class="mt-3">
            <textarea class="form-control" rows="3" placeholder="Type your reply..."></textarea>
            <button class="btn btn-primary mt-2">Send Reply</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Load Auctions Section
function loadAuctionsSection() {
  const contentArea = document.querySelector('.dashboard-content .p-4');
  contentArea.innerHTML = `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Auction Management</h2>
      <button class="btn btn-primary">
        <i class="bi bi-plus"></i> Create Auction
      </button>
    </div>
    
    <div class="stats-card">
      <div class="table-responsive">
        <table class="table">
          <thead>
            <tr>
              <th>Auction ID</th>
              <th>Title</th>
              <th>Seller</th>
              <th>Current Bid</th>
              <th>End Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#AUC001</td>
              <td>Vintage Camera</td>
              <td>John Doe</td>
              <td>$450</td>
              <td>2 hours</td>
              <td><span class="badge bg-success">Active</span></td>
              <td>
                <button class="btn btn-sm btn-outline-primary">View</button>
                <button class="btn btn-sm btn-outline-warning">Pause</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// Load Vendors Section
function loadVendorsSection() {
  const contentArea = document.querySelector('.dashboard-content .p-4');
  contentArea.innerHTML = `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Vendor Management</h2>
      <button class="btn btn-primary">
        <i class="bi bi-plus"></i> Approve Vendor
      </button>
    </div>
    
    <div class="stats-card">
      <div class="table-responsive">
        <table class="table">
          <thead>
            <tr>
              <th>Vendor ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Total Sales</th>
              <th>Rating</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#V001</td>
              <td>John Doe</td>
              <td>john@example.com</td>
              <td>$12,450</td>
              <td>⭐⭐⭐⭐⭐</td>
              <td><span class="badge bg-success">Verified</span></td>
              <td>
                <button class="btn btn-sm btn-outline-primary">View</button>
                <button class="btn btn-sm btn-outline-warning">Suspend</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// Load Settings Section
function loadSettingsSection() {
  const contentArea = document.querySelector('.dashboard-content .p-4');
  contentArea.innerHTML = `
    <h2 class="mb-4">Settings</h2>
    
    <div class="row">
      <div class="col-md-6">
        <div class="stats-card">
          <h5>General Settings</h5>
          <form>
            <div class="mb-3">
              <label class="form-label">Site Name</label>
              <input type="text" class="form-control" value="AuctionServices">
            </div>
            <div class="mb-3">
              <label class="form-label">Admin Email</label>
              <input type="email" class="form-control" value="admin@auctionservices.com">
            </div>
            <div class="mb-3">
              <label class="form-label">Commission Rate (%)</label>
              <input type="number" class="form-control" value="5">
            </div>
            <button type="submit" class="btn btn-primary">Save Changes</button>
          </form>
        </div>
      </div>
      <div class="col-md-6">
        <div class="stats-card">
          <h5>Payment Settings</h5>
          <form>
            <div class="mb-3">
              <label class="form-label">Payment Gateway</label>
              <select class="form-control">
                <option>Stripe</option>
                <option>PayPal</option>
                <option>Bank Transfer</option>
              </select>
            </div>
            <div class="mb-3">
              <label class="form-label">Minimum Bid Amount</label>
              <input type="number" class="form-control" value="10">
            </div>
            <button type="submit" class="btn btn-primary">Save Changes</button>
          </form>
        </div>
      </div>
    </div>
  `;
}

// Utility functions
function addNewUser() {
  alert('Add new user functionality would open a modal form');
}

function exportReport() {
  alert('Export report functionality would download a CSV/Excel file');
}

// Real-time updates simulation
setInterval(() => {
  // Update random stats
  const statsElements = document.querySelectorAll('.stats-card h3');
  if (statsElements.length > 0) {
    const randomIndex = Math.floor(Math.random() * statsElements.length);
    const currentValue = parseInt(statsElements[randomIndex].textContent.replace(/[^0-9]/g, ''));
    const change = Math.floor(Math.random() * 10) - 5;
    const newValue = currentValue + change;
    
    if (statsElements[randomIndex].textContent.includes('$')) {
      statsElements[randomIndex].textContent = '$' + newValue.toLocaleString();
    } else {
      statsElements[randomIndex].textContent = newValue.toLocaleString();
    }
  }
}, 30000); // Update every 30 seconds
