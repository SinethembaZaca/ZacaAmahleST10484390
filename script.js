const accordions = document.querySelectorAll('.accordion');

accordions.forEach(acc => {
  acc.addEventListener('click', () => {
    acc.classList.toggle('active');
    const panel = acc.nextElementSibling;
    panel.style.display = panel.style.display === 'block' ? 'none' : 'block';
  });
});

const galleryImages = document.querySelectorAll('.gallery img');
const lightbox = document.createElement('div');
lightbox.id = 'lightbox';
document.body.appendChild(lightbox);

galleryImages.forEach(img => {
  img.addEventListener('click', () => {
    lightbox.classList.add('active');
    const newImg = document.createElement('img');
    newImg.src = img.src;
    lightbox.innerHTML = '';
    lightbox.appendChild(newImg);
  });
});

lightbox.addEventListener('click', () => {
  lightbox.classList.remove('active');
});

function filterResources() {
  const input = document.getElementById('searchInput');
  const filter = input.value.toLowerCase();
  const items = document.getElementsByClassName('resource-item');

  for (let i = 0; i < items.length; i++) {
    const text = items[i].textContent || items[i].innerText;
    items[i].style.display = text.toLowerCase().includes(filter) ? '' : 'none';
  }
}

function validateContactForm(event) {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (name === '' || email === '' || message === '') {
    alert('Please fill in all fields.');
    return false;
  }

  if (!/\S+@\S+\.\S+/.test(email)) {
    alert('Please enter a valid email address.');
    return false;
  }

  alert('Message sent successfully!');
  document.getElementById('contactForm').reset();
}

function validateEnquiryForm(event) {
  event.preventDefault();
  const fullName = document.getElementById('fullName').value.trim();
  const email = document.getElementById('enquiryEmail').value.trim();
  const type = document.getElementById('enquiryType').value;

  if (fullName === '' || email === '' || type === '') {
    alert('Please complete all fields before submitting.');
    return false;
  }

  if (!/\S+@\S+\.\S+/.test(email)) {
    alert('Please enter a valid email address.');
    return false;
  }

  alert('Your enquiry has been submitted successfully!');
  document.getElementById('enquiryForm').reset();
}