const menuToggle = document.getElementById('menu-toggle');
const siteNav = document.getElementById('site-nav');
const form = document.getElementById('contact-form');
const statusMessage = document.getElementById('form-status');

menuToggle?.addEventListener('click', () => {
  siteNav?.classList.toggle('open');
});

const projects = [
  {
    title: 'Responsive Landing Page',
    description: 'Clean, mobile-first landing page with smooth visuals and a modern layout.',
    url: '#',
  },
  {
    title: 'JavaScript Photo Gallery',
    description: 'Interactive gallery with filtering, animations, and responsive design.',
    url: '#',
  },
  {
    title: 'Portfolio Website',
    description: 'Personal portfolio built with HTML, CSS, and JavaScript to showcase skills.',
    url: '#',
  },
];

const projectGrid = document.getElementById('project-grid');

if (projectGrid) {
  projectGrid.innerHTML = projects
    .map(
      (project) => `
      <article class="card">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <a href="${project.url}" target="_blank" rel="noopener noreferrer">View project</a>
      </article>
    `
    )
    .join('');
}

form?.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('name')?.value?.trim();
  const email = document.getElementById('email')?.value?.trim();
  const message = document.getElementById('message')?.value?.trim();

  if (!name || !email || !message) {
    statusMessage.textContent = 'Please fill in all fields.';
    return;
  }

  statusMessage.textContent = `Thanks, ${name}! Your message has been received.`;
  form.reset();
});
