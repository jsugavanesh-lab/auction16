// Pagination functionality
function initializePagination() {
  // Previous button
  const prevButton = document.getElementById('prevButton');
  if (prevButton) {
    prevButton.addEventListener('click', function() {
      if (this.disabled) return;
      
      const currentPage = document.querySelector('.btn-pagination-number.active').dataset.page;
      const targetPage = (parseInt(currentPage) - 1).toString();
      navigateToPage(targetPage);
    });
  }
  
  // Next button
  const nextButton = document.getElementById('nextButton');
  if (nextButton) {
    nextButton.addEventListener('click', function() {
      if (this.disabled) return;
      
      const currentPage = document.querySelector('.btn-pagination-number.active').dataset.page;
      const targetPage = (parseInt(currentPage) + 1).toString();
      navigateToPage(targetPage);
    });
  }
  
  // Number buttons
  const numberButtons = document.querySelectorAll('.btn-pagination-number');
  numberButtons.forEach(button => {
    button.addEventListener('click', function() {
      const targetPage = this.dataset.page;
      navigateToPage(targetPage);
    });
  });
}

// Navigate to specific page
function navigateToPage(targetPage) {
  // Remove active class from all number buttons
  document.querySelectorAll('.btn-pagination-number').forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Add active class to target page button
  const targetButton = document.querySelector(`.btn-pagination-number[data-page="${targetPage}"]`);
  if (targetButton) {
    targetButton.classList.add('active');
  }
  
  // Update Previous/Next button states
  updatePaginationButtons(targetPage);
  
  // Update page info
  updatePageInfo(targetPage);
  
  // Scroll to top of auction listings
  const allAuctionsSection = document.getElementById('allAuctions');
  if (allAuctionsSection) {
    allAuctionsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  
  // Load auction page data
  console.log('Navigating to page:', targetPage);
  loadAuctionPage(targetPage);
}

// Update pagination button states
function updatePaginationButtons(currentPage) {
  const prevButton = document.getElementById('prevButton');
  const nextButton = document.getElementById('nextButton');
  
  // Update Previous button
  if (currentPage === '1') {
    prevButton.disabled = true;
  } else {
    prevButton.disabled = false;
  }
  
  // Update Next button
  if (currentPage === '3') {
    nextButton.disabled = true;
  } else {
    nextButton.disabled = false;
  }
}

// Update page information display
function updatePageInfo(currentPage) {
  const currentPageInfo = document.getElementById('currentPageInfo');
  const totalPagesInfo = document.getElementById('totalPagesInfo');
  
  if (currentPageInfo) {
    currentPageInfo.textContent = currentPage;
  }
  if (totalPagesInfo) {
    totalPagesInfo.textContent = '3';
  }
}

// Load auction page data (simulation)
function loadAuctionPage(pageNum) {
  const allAuctionsSection = document.getElementById('allAuctions');
  if (!allAuctionsSection) return;
  
  // Show loading state
  allAuctionsSection.innerHTML = '<div class="text-center"><div class="spinner-border" role="status"></div></div>';
  
  // Simulate loading delay
  setTimeout(() => {
    // Different auction data for different pages
    const auctionData = {
      '1': generateAuctionCards(['laptop', 'painting', 'jewelry', 'vintage']),
      '2': generateAuctionCards(['phone', 'sculpture', 'watch', 'antique']),
      '3': generateAuctionCards(['tablet', 'photography', 'ring', 'collectible'])
    };
    
    allAuctionsSection.innerHTML = auctionData[pageNum] || auctionData['1'];
    
    // Reinitialize countdown timers for new items
    initializeCountdownTimers();
  }, 500);
}

// Generate auction cards HTML
function generateAuctionCards(items) {
  return items.map(item => `
    <div class="col-md-3 mb-4">
      <div class="card auction-card">
        <img src="https://picsum.photos/seed/${item}/300/200.jpg" class="card-img-top" alt="${item}">
        <div class="card-body">
          <h6 class="card-title">${item.charAt(0).toUpperCase() + item.slice(1)} Item</h6>
          <p class="text-muted small">Category</p>
          <div class="d-flex justify-content-between align-items-center">
            <span class="h5 text-primary">$${Math.floor(Math.random() * 2000) + 100}</span>
            <span class="badge bg-secondary">${Math.floor(Math.random() * 20) + 1} Bids</span>
          </div>
          <small class="text-muted">Ends in ${Math.floor(Math.random() * 5) + 1} days</small>
        </div>
      </div>
    </div>
  `).join('');
}

// Initialize countdown timers for auction items
function initializeCountdownTimers() {
  const timers = document.querySelectorAll('.timer');
  timers.forEach(timer => {
    if (timer.id && !timer.dataset.initialized) {
      timer.dataset.initialized = 'true';
      const endTime = new Date().getTime() + (Math.random() * 3 * 24 * 60 * 60 * 1000);
      updateCountdown(timer.id, endTime);
    }
  });
}

// Initialize pagination when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initializePagination();
  initializeCountdownTimers();
});

// Theme Toggle
document.getElementById("themeToggle").onclick = function() {
  document.body.classList.toggle("bg-dark");
  document.body.classList.toggle("text-white");
  
  // Update button text
  if (document.body.classList.contains("bg-dark")) {
    this.textContent = "Light Theme";
  } else {
    this.textContent = "Toggle Theme";
  }
};

// Mobile Theme Toggle
const mobileThemeToggle = document.getElementById("mobileThemeToggle");
if (mobileThemeToggle) {
  mobileThemeToggle.onclick = function() {
    document.body.classList.toggle("bg-dark");
    document.body.classList.toggle("text-white");
    
    // Update text for both theme toggles
    const mainToggle = document.getElementById("themeToggle");
    
    if (document.body.classList.contains("bg-dark")) {
      this.textContent = "Light Theme";
      mainToggle.textContent = "Light Theme";
    } else {
      this.textContent = "Toggle Theme";
      mainToggle.textContent = "Toggle Theme";
    }
  };
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Back to top button functionality
const backToTopButton = document.querySelector('button[onclick="window.scrollTo(0,0)"]');
if (backToTopButton) {
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      backToTopButton.style.display = 'block';
    } else {
      backToTopButton.style.display = 'none';
    }
  });
}

// Newsletter form submission
const newsletterForm = document.querySelector('footer form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    if (email) {
      alert('Thank you for subscribing with email: ' + email);
      this.reset();
    }
  });
}

// Auction countdown timer
function updateCountdown(elementId, endTime) {
  const element = document.getElementById(elementId);
  if (!element) return;
  
  const countdown = setInterval(() => {
    const now = new Date().getTime();
    const distance = endTime - now;
    
    if (distance < 0) {
      clearInterval(countdown);
      element.innerHTML = "Auction Ended";
      return;
    }
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    element.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }, 1000);
}

// Initialize countdown timers for auction items
function initializeCountdownTimers() {
  const timers = document.querySelectorAll('.timer');
  timers.forEach(timer => {
    if (timer.id && !timer.dataset.initialized) {
      timer.dataset.initialized = 'true';
      const endTime = new Date().getTime() + (Math.random() * 3 * 24 * 60 * 60 * 1000);
      updateCountdown(timer.id, endTime);
    }
  });
}

// Mobile menu enhancements
document.addEventListener('DOMContentLoaded', function() {
  initializePagination();
  initializeBlogPagination();
  initializeCountdownTimers();
  initializeMobileMenu();
});

// Mobile menu functionality
function initializeMobileMenu() {
  // Handle mobile menu show/hide
  const mobileMenu = document.getElementById('mobileMenu');
  const navbarToggler = document.querySelector('.navbar-toggler');
  
  if (mobileMenu && navbarToggler) {
    // Add touch feedback to navbar toggler
    navbarToggler.addEventListener('touchstart', function() {
      this.style.transform = 'scale(0.9)';
    });
    
    navbarToggler.addEventListener('touchend', function() {
      this.style.transform = 'scale(1)';
    });
    
    // Handle menu item clicks with better mobile feedback
    const mobileMenuItems = mobileMenu.querySelectorAll('.nav-link');
    mobileMenuItems.forEach(item => {
      item.addEventListener('touchstart', function() {
        this.style.transform = 'scale(0.98)';
        this.style.background = 'rgba(13, 110, 253, 0.1)';
      });
      
      item.addEventListener('touchend', function() {
        this.style.transform = 'scale(1)';
        this.style.background = '';
      });
    });
    
    // Handle mobile button clicks
    const mobileButtons = mobileMenu.querySelectorAll('.btn-modern-login, .btn-modern-signup, .btn-modern-theme');
    mobileButtons.forEach(button => {
      button.addEventListener('touchstart', function() {
        this.style.transform = 'scale(0.98)';
      });
      
      button.addEventListener('touchend', function() {
        this.style.transform = 'scale(1)';
      });
    });
  }
  
  // Add touch feedback to all interactive elements
  addTouchFeedback();
}

// Add touch feedback to interactive elements
function addTouchFeedback() {
  // Buttons
  const buttons = document.querySelectorAll('.btn, .btn-modern-login, .btn-modern-signup, .btn-modern-theme');
  buttons.forEach(button => {
    button.addEventListener('touchstart', function() {
      this.style.transform = 'scale(0.95)';
    });
    
    button.addEventListener('touchend', function() {
      this.style.transform = 'scale(1)';
    });
  });
  
  // Cards
  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    card.addEventListener('touchstart', function() {
      this.style.transform = 'scale(0.98)';
    });
    
    card.addEventListener('touchend', function() {
      this.style.transform = 'scale(1)';
    });
  });
  
  // Pagination buttons
  const paginationButtons = document.querySelectorAll('.btn-pagination-number, .btn-blog-pagination-number, .btn-pagination-prev, .btn-pagination-next, .btn-blog-pagination-prev, .btn-blog-pagination-next');
  paginationButtons.forEach(button => {
    button.addEventListener('touchstart', function() {
      this.style.transform = 'scale(0.95)';
    });
    
    button.addEventListener('touchend', function() {
      this.style.transform = 'scale(1)';
    });
  });
  
  // Navigation links
  const navLinks = document.querySelectorAll('.modern-nav-link');
  navLinks.forEach(link => {
    link.addEventListener('touchstart', function() {
      this.style.transform = 'scale(0.98)';
    });
    
    link.addEventListener('touchend', function() {
      this.style.transform = 'scale(1)';
    });
  });
  
  // Form inputs
  const formInputs = document.querySelectorAll('.form-control');
  formInputs.forEach(input => {
    input.addEventListener('touchstart', function() {
      this.style.transform = 'scale(1.02)';
    });
    
    input.addEventListener('touchend', function() {
      this.style.transform = 'scale(1)';
    });
  });
}

// Handle viewport changes for mobile
function handleViewportChange() {
  const width = window.innerWidth;
  
  if (width <= 768) {
    // Mobile optimizations
    document.body.classList.add('mobile-view');
    
    // Ensure proper touch scrolling
    document.documentElement.style.webkitOverflowScrolling = 'touch';
    
    // Prevent horizontal scroll
    document.body.style.overflowX = 'hidden';
  } else {
    // Desktop view
    document.body.classList.remove('mobile-view');
    document.body.style.overflowX = '';
  }
}

// Listen for viewport changes
window.addEventListener('resize', handleViewportChange);
window.addEventListener('orientationchange', handleViewportChange);

// Initialize on load
handleViewportChange();

// Bid functionality
function placeBid(auctionId, currentBid) {
  const bidAmount = prompt(`Current highest bid: $${currentBid}. Enter your bid amount:`);
  
  if (bidAmount && !isNaN(bidAmount)) {
    const bid = parseFloat(bidAmount);
    if (bid > currentBid) {
      alert(`Bid of $${bid} placed successfully!`);
      // In real implementation, this would send data to server
      console.log(`Bid placed for auction ${auctionId}: $${bid}`);
    } else {
      alert('Bid must be higher than current bid.');
    }
  }
}

// Search functionality
function searchAuctions(query) {
  // In real implementation, this would filter auctions on the page
  console.log('Searching for:', query);
  return true;
}

// Filter functionality
function filterAuctions(category, priceRange, sortBy) {
  // In real implementation, this would filter and sort auctions
  console.log('Filtering by:', { category, priceRange, sortBy });
  return true;
}

// Blog pagination functionality
function initializeBlogPagination() {
  // Previous button
  const prevButton = document.getElementById('blogPrevButton');
  if (prevButton) {
    prevButton.addEventListener('click', function() {
      if (this.disabled) return;
      
      const currentPage = document.querySelector('.btn-blog-pagination-number.active').dataset.page;
      const targetPage = (parseInt(currentPage) - 1).toString();
      navigateToBlogPage(targetPage);
    });
  }
  
  // Next button
  const nextButton = document.getElementById('blogNextButton');
  if (nextButton) {
    nextButton.addEventListener('click', function() {
      if (this.disabled) return;
      
      const currentPage = document.querySelector('.btn-blog-pagination-number.active').dataset.page;
      const targetPage = (parseInt(currentPage) + 1).toString();
      navigateToBlogPage(targetPage);
    });
  }
  
  // Number buttons
  const numberButtons = document.querySelectorAll('.btn-blog-pagination-number');
  numberButtons.forEach(button => {
    button.addEventListener('click', function() {
      const targetPage = this.dataset.page;
      navigateToBlogPage(targetPage);
    });
  });
}

// Navigate to specific blog page
function navigateToBlogPage(targetPage) {
  // Remove active class from all number buttons
  document.querySelectorAll('.btn-blog-pagination-number').forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Add active class to target page button
  const targetButton = document.querySelector(`.btn-blog-pagination-number[data-page="${targetPage}"]`);
  if (targetButton) {
    targetButton.classList.add('active');
  }
  
  // Update Previous/Next button states
  updateBlogPaginationButtons(targetPage);
  
  // Update page info
  updateBlogPageInfo(targetPage);
  
  // Scroll to top of blog posts
  const blogPosts = document.querySelector('.col-lg-8');
  if (blogPosts) {
    blogPosts.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  
  // Load blog page data
  console.log('Navigating to blog page:', targetPage);
  loadBlogPage(targetPage);
}

// Update blog pagination button states
function updateBlogPaginationButtons(currentPage) {
  const prevButton = document.getElementById('blogPrevButton');
  const nextButton = document.getElementById('blogNextButton');
  
  // Update Previous button
  if (currentPage === '1') {
    prevButton.disabled = true;
  } else {
    prevButton.disabled = false;
  }
  
  // Update Next button
  if (currentPage === '3') {
    nextButton.disabled = true;
  } else {
    nextButton.disabled = false;
  }
}

// Update blog page information display
function updateBlogPageInfo(currentPage) {
  const currentPageInfo = document.getElementById('blogCurrentPageInfo');
  const totalPagesInfo = document.getElementById('blogTotalPagesInfo');
  
  if (currentPageInfo) {
    currentPageInfo.textContent = currentPage;
  }
  if (totalPagesInfo) {
    totalPagesInfo.textContent = '3';
  }
}

// Load blog page data (simulation)
function loadBlogPage(pageNum) {
  const blogPostsSection = document.querySelector('.col-lg-8');
  if (!blogPostsSection) return;
  
  // Show loading state
  blogPostsSection.innerHTML = '<div class="text-center"><div class="spinner-border" role="status"></div></div>';
  
  // Simulate loading delay
  setTimeout(() => {
    // Different blog data for different pages
    const blogData = {
      '1': generateBlogPosts(['featured', 'post1', 'post2', 'post3', 'post4']),
      '2': generateBlogPosts(['post5', 'post6', 'post7', 'post8']),
      '3': generateBlogPosts(['post9', 'post10', 'post11', 'post12'])
    };
    
    blogPostsSection.innerHTML = blogData[pageNum] || blogData['1'];
  }, 500);
}

// Generate blog posts HTML
function generateBlogPosts(posts) {
  const postTemplates = {
    'featured': `
      <div class="col-12 mb-4">
        <div class="card shadow">
          <img src="https://picsum.photos/seed/featured/800/400.jpg" class="card-img-top" alt="Featured Post">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="badge bg-primary">Featured</span>
              <small class="text-muted">March 15, 2026</small>
            </div>
            <h3 class="card-title">The Ultimate Guide to Online Auction Success in 2026</h3>
            <p class="card-text">Discover proven strategies for maximizing your auction success, from listing optimization to bidding techniques that win.</p>
            <div class="d-flex justify-content-between align-items-center">
              <div>
                <img src="https://picsum.photos/seed/author1/40/40.jpg" class="rounded-circle me-2" alt="Author">
                <small>Sarah Johnson</small>
              </div>
              <a href="blog-details.html" class="btn btn-primary">Read More</a>
            </div>
          </div>
        </div>
      </div>
    `,
    'post1': `
      <div class="col-md-6 mb-4">
        <div class="card h-100">
          <img src="https://picsum.photos/seed/post1/400/250.jpg" class="card-img-top" alt="Blog Post">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="badge bg-success">Tips</span>
              <small class="text-muted">March 12, 2026</small>
            </div>
            <h5 class="card-title">5 Common Mistakes New Auction Bidders Make</h5>
            <p class="card-text">Avoid these pitfalls to become a successful auction bidder and get the best deals.</p>
            <div class="d-flex justify-content-between align-items-center">
              <small>By Mike Chen</small>
              <a href="blog-details.html" class="btn btn-sm btn-outline-primary">Read</a>
            </div>
          </div>
        </div>
      </div>
    `,
    'post2': `
      <div class="col-md-6 mb-4">
        <div class="card h-100">
          <img src="https://picsum.photos/seed/post2/400/250.jpg" class="card-img-top" alt="Blog Post">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="badge bg-warning">Selling</span>
              <small class="text-muted">March 10, 2026</small>
            </div>
            <h5 class="card-title">How to Price Your Items for Maximum Auction Value</h5>
            <p class="card-text">Learn the art of pricing your items to attract bidders and maximize your returns.</p>
            <div class="d-flex justify-content-between align-items-center">
              <small>By Emily Davis</small>
              <a href="blog-details.html" class="btn btn-sm btn-outline-primary">Read</a>
            </div>
          </div>
        </div>
      </div>
    `,
    'post3': `
      <div class="col-md-6 mb-4">
        <div class="card h-100">
          <img src="https://picsum.photos/seed/post3/400/250.jpg" class="card-img-top" alt="Blog Post">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="badge bg-info">Technology</span>
              <small class="text-muted">March 8, 2026</small>
            </div>
            <h5 class="card-title">AI and the Future of Online Auctions</h5>
            <p class="card-text">Explore how artificial intelligence is revolutionizing the auction industry.</p>
            <div class="d-flex justify-content-between align-items-center">
              <small>By Alex Kumar</small>
              <a href="blog-details.html" class="btn btn-sm btn-outline-primary">Read</a>
            </div>
          </div>
        </div>
      </div>
    `,
    'post4': `
      <div class="col-md-6 mb-4">
        <div class="card h-100">
          <img src="https://picsum.photos/seed/post4/400/250.jpg" class="card-img-top" alt="Blog Post">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="badge bg-danger">Security</span>
              <small class="text-muted">March 5, 2026</small>
            </div>
            <h5 class="card-title">Protecting Yourself from Auction Scams</h5>
            <p class="card-text">Essential tips for staying safe while participating in online auctions.</p>
            <div class="d-flex justify-content-between align-items-center">
              <small>By Lisa Park</small>
              <a href="blog-details.html" class="btn btn-sm btn-outline-primary">Read</a>
            </div>
          </div>
        </div>
      </div>
    `
  };
  
  // Generate additional posts for pages 2 and 3
  for (let i = 5; i <= 12; i++) {
    postTemplates[`post${i}`] = `
      <div class="col-md-6 mb-4">
        <div class="card h-100">
          <img src="https://picsum.photos/seed/post${i}/400/250.jpg" class="card-img-top" alt="Blog Post">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="badge bg-secondary">Article</span>
              <small class="text-muted">March ${15 - i}, 2026</small>
            </div>
            <h5 class="card-title">Blog Post Title ${i}</h5>
            <p class="card-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.</p>
            <div class="d-flex justify-content-between align-items-center">
              <small>By Author ${i}</small>
              <a href="blog-details.html" class="btn btn-sm btn-outline-primary">Read</a>
            </div>
          </div>
        </div>
      </div>
    `;
  }
  
  return `<div class="row">${posts.map(post => postTemplates[post] || postTemplates['post1']).join('')}</div>`;
}
