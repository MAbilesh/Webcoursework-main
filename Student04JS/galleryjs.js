// Get all image-items with the class 'image-item'
const imageItems = document.querySelectorAll('.image-item');

// JavaScript code to hide the tooltips on page load
window.addEventListener('DOMContentLoaded', () => {
  const detailsElements = document.querySelectorAll('.details');
  detailsElements.forEach(details => {
    details.style.opacity = 0;
    details.style.transform = 'scale(0)';
  });
});

// Loop through each image-item and add event listeners
imageItems.forEach(item => {
  item.addEventListener('mouseover', showTooltip);
  item.addEventListener('mouseout', hideTooltip);
});

function showTooltip(event) {
  // Get the details element associated with the image-item
  const details = event.currentTarget.querySelector('.details');
  
  // Show the tooltip
  details.style.opacity = 1;
  details.style.transform = 'scale(1)';
}

function hideTooltip(event) {
  // Get the details element associated with the image-item
  const details = event.currentTarget.querySelector('.details');
  
  // Hide the tooltip
  details.style.opacity = 0;
  details.style.transform = 'scale(0)';
}

// JavaScript code to handle color scheme buttons
const lightModeBtn = document.getElementById('light-mode-btn');
const darkModeBtn = document.getElementById('dark-mode-btn');
const littleDarkModeBtn = document.getElementById('little-dark-mode-btn');

lightModeBtn.addEventListener('click', () => {
  document.body.classList.remove('dark-mode', 'little-dark-mode');
});

darkModeBtn.addEventListener('click', () => {
  document.body.classList.remove('little-dark-mode');
  document.body.classList.add('dark-mode');
});

littleDarkModeBtn.addEventListener('click', () => {
  document.body.classList.remove('dark-mode');
  document.body.classList.add('little-dark-mode');
});

// JavaScript code to handle font size buttons
const decreaseFontBtn = document.getElementById('decrease-font-btn');
const defaultFontBtn = document.getElementById('default-font-btn');
const increaseFontBtn = document.getElementById('increase-font-btn');

decreaseFontBtn.addEventListener('click', () => {
  document.getElementById('content').style.fontSize = '14px';
});

defaultFontBtn.addEventListener('click', () => {
  document.getElementById('content').style.fontSize = '16px';
});

increaseFontBtn.addEventListener('click', () => {
  document.getElementById('content').style.fontSize = '18px';
});

