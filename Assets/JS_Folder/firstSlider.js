//First Slider.......
export function firstSlider() {
// Array of image paths
const images = [
  './Assets/Images/banner-image.png',
  './Assets/Images/download.jpg'
];

let currentIndex = 0;

const imgElement = document.querySelector('.hero-grid-image img');
const leftArrow = document.querySelector('.hero-arrow-left');
const rightArrow = document.querySelector('.hero-arrow-right');

// Show current image
function showImage(index) {
  imgElement.src = images[index];
}

// Left arrow click
leftArrow.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
});

// Right arrow click
rightArrow.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
});

// Initialize
showImage(currentIndex);

//End of slider functionality for hero section



}
