const projectData = [
  {
    image: 'assets/project-stadium.png',
    alt: 'King Fahad Stadium bulk excavation construction site',
    tag: 'INFRASTRUCTURE',
    title: 'King Fahad Stadium - Bulk Excavation',
    context: 'NEOM Base Economy Assets',
    secondary: 'Riyadh Roads Entrances Landscape Construction',
    description: 'A design-and-build project delivered in Shigri, Saudi Arabia, from May 2023 to January 2024.'
  },
  {
    image: 'assets/project-neom.png',
    alt: 'NEOM Base Economy Assets construction site',
    tag: 'SUPERSTRUCTURE',
    title: 'NEOM Base Economy Assets',
    context: 'King Fahad Stadium - Bulk Excavation',
    secondary: 'Riyadh Roads Entrances Landscape Construction',
    description: 'A design-and-build project delivered in Shigri, Saudi Arabia, from May 2023 to January 2024.'
  },
  {
    image: 'assets/project-landscape.png',
    alt: 'Riyadh Roads Entrances landscape construction',
    tag: 'LANDSCAPE',
    title: 'Riyadh Roads Entrances Landscape Construction',
    context: 'King Fahad Stadium - Bulk Excavation',
    secondary: 'NEOM Base Economy Assets',
    description: 'A design-and-build project delivered in Shigri, Saudi Arabia, from May 2023 to January 2024.'
  }
];

document.querySelectorAll('.nav-dropdown > button').forEach((button) => {
  button.addEventListener('click', () => {
    const dropdown = button.parentElement;
    const willOpen = !dropdown.classList.contains('is-open');
    document.querySelectorAll('.nav-dropdown.is-open').forEach((item) => {
      item.classList.remove('is-open');
      item.querySelector('button')?.setAttribute('aria-expanded', 'false');
    });
    dropdown.classList.toggle('is-open', willOpen);
    button.setAttribute('aria-expanded', String(willOpen));
  });
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.nav-dropdown')) {
    document.querySelectorAll('.nav-dropdown.is-open').forEach((item) => {
      item.classList.remove('is-open');
      item.querySelector('button')?.setAttribute('aria-expanded', 'false');
    });
  }
});

const featuredProjects = document.querySelector('.projects');
const landscapeSection = document.querySelector('.landscape');
if (featuredProjects && landscapeSection) {
  featuredProjects.after(landscapeSection);
}

const slider = document.querySelector('[data-project-slider]');
if (slider) {
  const background = slider.querySelector('.projects__background');
  const image = slider.querySelector('[data-project-image]');
  const tag = slider.querySelector('[data-project-tag]');
  const cardTitle = slider.querySelector('[data-project-card-title]');
  const description = slider.querySelector('[data-project-description]');
  const tabs = [...slider.querySelectorAll('.project-switch')];
  const content = [slider.querySelector('.projects__headline'), slider.querySelector('.project-card')];
  const scrollOrder = [1, 0, 2];
  let activeProject = -1;

  const selectProject = (index) => {
    const project = projectData[index];
    content.forEach((item) => { item.style.opacity = '0'; item.style.transform = 'translateY(12px)'; });
    window.setTimeout(() => {
      background.style.backgroundImage = `url('${project.image}')`;
      image.src = project.image;
      image.alt = project.alt;
      tag.textContent = project.tag;
      cardTitle.textContent = project.title;
      description.textContent = project.description;
      content.forEach((item) => { item.style.opacity = '1'; item.style.transform = 'translateY(0)'; });
    }, 180);
    tabs.forEach((tab, tabIndex) => {
      const active = Number(tab.dataset.project) === index;
      tab.classList.toggle('is-active', active);
    });
  };

  tabs.forEach((tab) => tab.addEventListener('click', () => selectProject(Number(tab.dataset.project))));

  const updateProjectOnScroll = () => {
    const range = slider.offsetHeight - window.innerHeight;
    const progress = Math.min(1, Math.max(0, (window.scrollY - slider.offsetTop) / Math.max(range, 1)));
    const step = Math.min(scrollOrder.length - 1, Math.floor(progress * scrollOrder.length));
    const projectIndex = scrollOrder[step];
    if (projectIndex !== activeProject) {
      activeProject = projectIndex;
      selectProject(projectIndex);
    }
  };

  window.addEventListener('scroll', updateProjectOnScroll, { passive: true });
  window.addEventListener('resize', updateProjectOnScroll);
  updateProjectOnScroll();
}

const statsSection = document.querySelector('.stats');
const statCounters = statsSection ? [...statsSection.querySelectorAll('[data-stat-count]')] : [];

if (statsSection && statCounters.length) {
  let animationFrame;

  const renderCounters = (progress) => {
    statCounters.forEach((counter) => {
      const target = Number(counter.dataset.statCount);
      const value = Math.round(target * progress).toLocaleString('en-US');
      counter.textContent = `${value}${counter.dataset.statSuffix || ''}`;
    });
  };

  const animateCounters = () => {
    window.cancelAnimationFrame(animationFrame);
    const start = performance.now();
    const duration = 1400;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - ((1 - progress) ** 3);
      renderCounters(eased);
      if (progress < 1) animationFrame = window.requestAnimationFrame(tick);
    };

    renderCounters(0);
    animationFrame = window.requestAnimationFrame(tick);
  };

  const statsObserver = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) animateCounters();
    else {
      window.cancelAnimationFrame(animationFrame);
      renderCounters(0);
    }
  }, { threshold: 0.2 });

  statsObserver.observe(statsSection);
}

const opportunity = document.querySelector('.opportunity');
const opportunityStage = opportunity?.querySelector('[data-opportunity-stage]');
const opportunityItems = opportunityStage ? [...opportunityStage.querySelectorAll('.opportunity__item')] : [];
if (opportunity && opportunityStage && opportunityItems.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let activeStep = -1;
  const updateOpportunity = () => {
    const range = opportunity.offsetHeight - window.innerHeight;
    const progress = range > 0 ? (window.scrollY - opportunity.offsetTop) / range : 0;
    const step = Math.min(opportunityItems.length - 1, Math.max(0, Math.floor(progress * opportunityItems.length)));
    if (step === activeStep) return;
    activeStep = step;
    opportunityItems.forEach((item, index) => {
      const active = index === step;
      item.classList.toggle('is-active', active);
    });
    opportunity.dataset.opportunityStep = String(step);
  };
  window.addEventListener('scroll', updateOpportunity, { passive: true });
  window.addEventListener('resize', updateOpportunity);
  updateOpportunity();
}

const processSection = document.querySelector('.process');
const processMarkers = processSection ? [...processSection.querySelectorAll('.process__marker')] : [];

if (processSection && processMarkers.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const updateProcessMarkers = () => {
    const range = processSection.offsetHeight - window.innerHeight;
    const progress = Math.min(1, Math.max(0, (window.scrollY - processSection.offsetTop) / Math.max(range, 1)));
    processMarkers.forEach((marker, index) => {
      const markerProgress = Math.min(1, Math.max(index === 0 ? 0.45 : 0, (progress - (index * 0.16)) / 0.22));
      marker.style.setProperty('--marker-opacity', markerProgress.toFixed(3));
      marker.style.setProperty('--marker-offset', `${(1 - markerProgress) * -28}px`);
      const step = marker.closest('.process__step');
      step.style.setProperty('--step-opacity', markerProgress.toFixed(3));
      step.style.setProperty('--step-offset', `${(1 - markerProgress) * 18}px`);
    });
  };
  window.addEventListener('scroll', updateProcessMarkers, { passive: true });
  window.addEventListener('resize', updateProcessMarkers);
  updateProcessMarkers();
}

const revealHeadings = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')]
  .filter((heading) => !heading.closest('.sr-only'));

revealHeadings.forEach((heading) => {
  heading.classList.add('heading-reveal');
  let wordIndex = 0;
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT, {
    acceptNode: (node) => node.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
  });
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  textNodes.forEach((node) => {
    const fragment = document.createDocumentFragment();
    node.textContent.split(/(\s+)/).forEach((part) => {
      if (/^\s+$/.test(part) || !part) fragment.append(part);
      else {
        const word = document.createElement('span');
        word.className = 'heading-reveal-word';
        word.style.setProperty('--heading-index', wordIndex++);
        word.textContent = part;
        fragment.append(word);
      }
    });
    node.replaceWith(fragment);
  });
});

if (revealHeadings.length) {
  const headingObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      target.classList.toggle('is-visible', isIntersecting);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  revealHeadings.forEach((heading) => headingObserver.observe(heading));
}
