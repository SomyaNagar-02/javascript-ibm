// Mobile navigation toggle
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.site-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      siteNav.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    }
  });
});

// Search functionality for destination cards
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const destinationCards = document.querySelectorAll('.destination-card');

searchForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const query = searchInput?.value.trim().toLowerCase() || '';

  destinationCards.forEach((card) => {
    const text = (card.getAttribute('data-search') || card.textContent).toLowerCase();
    card.style.display = text.includes(query) ? '' : 'none';
  });
});

searchInput?.addEventListener('input', () => {
  if (searchInput.value.trim() === '') {
    destinationCards.forEach((card) => {
      card.style.display = '';
    });
  }
});

// Country-based recommendation rendering
const countryData = {
  India: [
    {
      name: 'Taj Mahal',
      description: 'A breathtaking marble monument rich in history and romance.',
      image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Goa Beach',
      description: 'Enjoy golden sands, beach clubs, and relaxed coastal charm.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80'
    }
  ],
  Japan: [
    {
      name: 'Mount Fuji',
      description: 'A majestic volcano and one of Japan’s most iconic landmarks.',
      image: 'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Fushimi Inari Shrine',
      description: 'Walk through thousands of crimson torii gates in a peaceful setting.',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80'
    }
  ],
  France: [
    {
      name: 'Eiffel Tower',
      description: 'Paris’s iconic landmark that glows beautifully at night.',
      image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Louvre Museum',
      description: 'Home to historical masterpieces and world-famous art collections.',
      image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80'
    }
  ]
};

const countrySelect = document.getElementById('countrySelect');
const countryResults = document.getElementById('countryResults');

function renderCountryRecommendations(country) {
  if (!countryResults) return;

  const items = countryData[country] || [];
  countryResults.innerHTML = items
    .map(
      (item) => `
        <article class="destination-card">
          <img src="${item.image}" alt="${item.name}" />
          <div class="card-body">
            <h3>${item.name}</h3>
            <p class="location">${country}</p>
            <p>${item.description}</p>
          </div>
        </article>
      `
    )
    .join('');
}

countrySelect?.addEventListener('change', (event) => {
  renderCountryRecommendations(event.target.value);
});

if (countryResults) {
  renderCountryRecommendations(countrySelect?.value || 'India');
}

// Contact form validation and success alert
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !subject || !message) {
    formMessage.textContent = 'Please fill out all required fields.';
    formMessage.className = 'form-message error';
    return;
  }

  if (!emailRegex.test(email)) {
    formMessage.textContent = 'Please enter a valid email address.';
    formMessage.className = 'form-message error';
    return;
  }

  formMessage.textContent = 'Thank you! Your message has been sent successfully.';
  formMessage.className = 'form-message success';
  contactForm.reset();
});
