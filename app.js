// ==========================================================================
// ⚡ Portfolio Interactivity & Interactive Features
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons with robust loading recovery block
  function initIcons() {
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    } else {
      let retries = 0;
      const interval = setInterval(() => {
        if (typeof lucide !== 'undefined') {
          lucide.createIcons();
          clearInterval(interval);
        } else if (retries > 50) {
          clearInterval(interval); // Stop retrying after 5 seconds
        }
        retries++;
      }, 100);
    }
  }
  initIcons();

  /* --- 1. Mobile Navigation Toggle --- */
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');
  
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      // Toggle menu icon between burger and x
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        const isMenu = icon.getAttribute('data-lucide') === 'menu';
        icon.setAttribute('data-lucide', isMenu ? 'x' : 'menu');
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }
    });

    // Close mobile nav when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
          icon.setAttribute('data-lucide', 'menu');
          if (typeof lucide !== 'undefined') lucide.createIcons();
        }
      });
    });
  }

  /* --- 2. Navbar Scrolling Backdrop Style --- */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  /* --- 3. Dynamic Interactive SVG Node System in Hero --- */
  const heroSvg = document.getElementById('hero-svg');
  const linesGroup = document.getElementById('lines-group');
  const nodesGroup = document.getElementById('nodes-group');

  if (heroSvg && linesGroup && nodesGroup) {
    const width = 450;
    const height = 400;
    heroSvg.setAttribute('viewBox', `0 0 ${width} ${height}`);

    const nodes = [];
    const numNodes = 20;
    const maxDistance = 100;

    // Generate random nodes
    for (let i = 0; i < numNodes; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        r: i % 3 === 0 ? 5 : 3.5,
        type: i % 3 === 0 ? 'primary' : 'secondary'
      });
    }

    function animateNodes() {
      // Clear SVG groups
      nodesGroup.innerHTML = '';
      linesGroup.innerHTML = '';

      // Update positions and bounce on walls
      nodes.forEach(node => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x <= 10 || node.x >= width - 10) node.vx *= -1;
        if (node.y <= 10 || node.y >= height - 10) node.vy *= -1;

        // Render circle node
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', node.x);
        circle.setAttribute('cy', node.y);
        circle.setAttribute('r', node.r);
        circle.setAttribute('class', `node-circle ${node.type === 'primary' ? '' : 'sec'}`);
        nodesGroup.appendChild(circle);
      });

      // Render relationships (lines)
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', nodes[i].x);
            line.setAttribute('y1', nodes[i].y);
            line.setAttribute('x2', nodes[j].x);
            line.setAttribute('y2', nodes[j].y);
            line.setAttribute('class', 'node-line');
            
            // Set dynamic opacity based on proximity
            const opacity = (1 - dist / maxDistance) * 0.25;
            line.style.opacity = opacity;
            linesGroup.appendChild(line);
          }
        }
      }

      requestAnimationFrame(animateNodes);
    }

    animateNodes();
  }

  /* --- 4. Portfolio Filters --- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from other buttons
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          // Force reflow and fade in
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease';
            card.style.opacity = '1';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* --- 5. Scroll Reveal Engine --- */
  const reveals = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Stop observing after animation completes
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(el => revealObserver.observe(el));

  /* --- 6. Progressive Skills Loader --- */
  const skillBars = document.querySelectorAll('.stack-bar');
  
  const skillObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const targetWidth = bar.getAttribute('data-width');
        bar.style.width = targetWidth;
        observer.unobserve(bar);
      }
    });
  }, {
    threshold: 0.5
  });

  skillBars.forEach(bar => skillObserver.observe(bar));


});
