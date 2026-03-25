// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Menu Tabs Functionality
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetTab = btn.dataset.tab;
        
        // Update active tab button
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Update active tab content
        tabContents.forEach(content => content.classList.remove('active'));
        document.getElementById(targetTab).classList.add('active');
    });
});

// Fade-in Animations on Scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Order System
function orderItem(itemName) {
  console.log('=== ORDER DEBUG ===');
  console.log('Item:', itemName);
  
  const tableNum = prompt("رقم الطاولة:");
  console.log('Table input:', tableNum);
  
  if (tableNum === null || tableNum.trim() === '') {
    console.log('Cancelled - no table');
    return;
  }
  
  const message = `الزبون في الطاولة رقم ${tableNum} طلب ${itemName}`;
  console.log('Full message:', message);
  
  const confirmed = confirm(`هل حقا تريد طلب ${itemName}؟`);
  console.log('Confirmed:', confirmed);
  
  if (confirmed) {
    const phone = '+212629051899';
    const whatsappURL = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    console.log('WhatsApp URL:', whatsappURL);
    console.log('Opening window...');
    const win = window.open(whatsappURL, '_blank');
    console.log('Window opened:', win != null);
  }
  
  console.log('=== END DEBUG ===');
}

// Event delegation for order buttons
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('order-btn')) {
    const itemName = e.target.dataset.item;
    orderItem(itemName);
  }
});

// Slider Controls - Full Manual + Auto



// Initialize map
let map;

function initMap() {
// H2GQ+VHM Mechra Bel Ksiri - exact coordinates from Google Maps lookup
    const lat = 34.5772244;
    const lng = -5.9610647;
    map = L.map('map').setView([lat, lng], 17);
    L.marker([lat, lng]).addTo(map)
        .bindPopup('<strong>Arizona Cafe/Restaurant</strong><br>H2GQ+VHM<br>Mechra Bel Ksiri<br>0537905095<br><a href="https://wa.me/212537905095">تواصل واتساب</a>')
        .openPopup();
    // Google Maps tiles for more accurate rendering
    L.tileLayer('https://mt1.google.com/vt?x={x}&y={y}&z={z}&key=AIzaSyDmqFX6czujTTdW__4g_h6c4h_kWnHLr9M', {
        attribution: '&copy; Google Maps'
    }).addTo(map);
    
    // Add accuracy circle
    L.circle([lat, lng], {radius: 50, color: '#FF6B35', fillOpacity: 0.2}).addTo(map);
}

// Initialize map when page loads
document.addEventListener('DOMContentLoaded', function() {
  initMap();
  
  // Dynamically add order buttons to ALL menu cards
  document.querySelectorAll('.menu-card .card-info').forEach(info => {
    if (!info.querySelector('.order-btn')) {
      const itemName = info.querySelector('h4').textContent;
      const btn = document.createElement('button');
      btn.className = 'order-btn';
      btn.dataset.item = itemName;
      btn.textContent = 'طلب';
      info.appendChild(btn);
    }
  });
});
