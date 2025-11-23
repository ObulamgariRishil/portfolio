// Smooth scroll and fade-in animations

document.addEventListener('DOMContentLoaded', () => {
    // Prevent scroll when modal is open
    const toggleBodyScroll = (disable) => {
      if (disable) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    };
  // Fade-in sections on scroll
  const fadeSections = document.querySelectorAll('.fade-in-section');
  const fadeInOnScroll = () => {
    fadeSections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) {
        section.classList.add('visible');
      }
    });
  };
  window.addEventListener('scroll', fadeInOnScroll);
  fadeInOnScroll();

  // Parallax effect for hero
  const hero = document.querySelector('.hero');
  window.addEventListener('scroll', () => {
    if (window.scrollY < window.innerHeight) {
      hero.style.backgroundPositionY = `${window.scrollY * 0.4}px`;
    }
  });

  // Neon hover for buttons
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      btn.classList.add('glow');
    });
    btn.addEventListener('mouseleave', () => {
      btn.classList.remove('glow');
    });
  });

  // Glitch text animation
  const glitch = document.querySelector('.glitch');
  if (glitch) {
    setInterval(() => {
      glitch.classList.toggle('neon');
    }, 700);
  }

  // Contact form AJAX
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const res = await fetch('/api/contact', {
        method: 'POST',
        body: formData
      });
      if (res.ok) {
        alert('Message sent!');
        contactForm.reset();
      } else {
        alert('Failed to send. Try again!');
      }
    });
  }

  // About section glow hover animation
  document.querySelectorAll('.about .card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.boxShadow = '0 0 32px #00eaff, 0 0 64px #ff7b00';
      card.style.textShadow = '0 0 16px #00eaff, 0 0 32px #ff7b00';
      card.style.background = '#181c27ee';
      card.style.transform = 'scale(1.12) rotate(-3deg)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.boxShadow = '';
      card.style.textShadow = '';
      card.style.background = '';
      card.style.transform = '';
    });
  });

  // Project modal info
  const projectInfo = {
    'epsilon-iv': {
      title: 'Epsilon-IV',
      desc: `Step into the shoes of Cylil, a special agent of the Talos Corporation. On a return trip from mission, you encounter a distress signal from the mining station Epsilon IV. What was supposed to be a routine trip turns into a desperate rescue mission.<br><br>Use your radio to contact the workers, interact with them and the environment to solve problems. And ultimately bring them back alive for that sweet paycheck.<br><br>However, it may not be as easy as you'd like; with a looming nuclear reactor meltdown, and a new form of life you've never seen before; you'd need to balance stealth with time.<br><br><b>Controls:</b><br>WASD – Move<br>E – Interact / Pick Up<br>Space – Jump | C – Toggle Crouch | Shift – Sprint<br>LMB (Click) – Short Throw | Hold LMB – Charge Throw<br>Enter - use chat | R - use radio (STT)<br><br>Made by Bo, Ruru, & ThatRyGuy. Entry for Player2 AI Game Jam #3.`,
      link: 'https://jeffrobot.itch.io/epsilon-iv',
      main: 'https://img.itch.zone/aW1hZ2UvMzk3ODA1MS8yMzk3OTg5OC5wbmc=/original/diJoko.png',
      images: [
        'https://img.itch.zone/aW1hZ2UvMzk3ODA1MS8yMzk3OTg5OC5wbmc=/original/diJoko.png',
        'https://img.itch.zone/aW1hZ2UvMzk3ODA1MS8yMzk3OTkwMS5wbmc=/original/PCSzqX.png',
        'https://img.itch.zone/aW1hZ2UvMzk3ODA1MS8yMzk3OTg5OS5wbmc=/original/DRC1%2F%2F.png',
        'https://img.itch.zone/aW1hZ2UvMzk3ODA1MS8yMzk3OTkwMi5wbmc=/original/XMVcv0.png',
        'https://img.itch.zone/aW1hZ2UvMzk3ODA1MS8yMzk3OTkw3wbmc=/original/tzI3%2Bz.png'
      ]
    },
    'flappuccino': {
      title: 'Flappuccino',
      desc: `A game where you play as a coffee mug flapping left and right to collect coffee beans to refill your caffeine bar and survive. Buy upgrades to stay longer and increase your score.<br><br><b>Power Ups:</b><br>Jump Boost: Increases jump power<br>Speed Boost: Flap faster<br>Beans: More beans spawn<br><br>Try to beat the creator's score of 608!<br><br>Made for Code For A Cause GameJam 2025. Credits to Polymars for the original game and assets.`,
      link: 'https://thatryguy.itch.io/flappuccino',
      main: 'https://img.itch.zone/aW1hZ2UvMzM3MjQ5Ny8yMDEzNDY2NS5wbmc=/original/UGmm%2BQ.png',
      images: [
        'https://img.itch.zone/aW1hZ2UvMzM3MjQ5Ny8yMDEzNDY2NS5wbmc=/original/UGmm%2BQ.png',
        'https://img.itch.zone/aW1hZ2UvMzM3MjQ5Ny8yMDEzNDY2Ni5wbmc=/original/L2Tz9l.png',
        'https://img.itch.zone/aW1hZ2UvMzM3MjQ5Ny8yMDEzNDY2Ny5wbmc=/original/vX2JtU.png'
      ]
    },
    'inventors-final-words': {
      title: "Inventor’s Final Words",
      desc: `Solve the mystery behind the murder of a well known inventor, who has made one of the biggest breakthroughs in mankind, the neurocrypt. His last message will reveal everything.<br><br>Features stealth sections, memory puzzles, and a story-driven experience.<br><br>Made by: @r3d, @Metokaro, @ThatRyGuy, Charlotte (@composerofmusic). Entry for Mystery Game Jam 2025.`,
      link: 'https://metokaro.itch.io/inventors-final-words',
      main: 'https://img.itch.zone/aW1hZ2UvMzQ3ODQwMS8yMTAzNTIxNC5wbmc=/original/tU%2BdZR.png',
      images: [
        'https://img.itch.zone/aW1hZ2UvMzQ3ODQwMS8yMTAzNTIxNC5wbmc=/original/tU%2BdZR.png',
        'https://img.itch.zone/aW1hZ2UvMzQ3ODQwMS8yMTAzNTIzMS5wbmc=/original/GTPM7h.png',
        'https://img.itch.zone/aW1hZ2UvMzQ3ODQwMS8yMTAzNTI0Ni5wbmc=/original/oP9bUi.png'
      ]
    }
  };

  const modal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', (e) => {
      const key = card.getAttribute('data-project');
      if (projectInfo[key]) {
        let mainImgHtml = '';
        if (projectInfo[key].main) {
          mainImgHtml = `<img src='${projectInfo[key].main}' alt='${projectInfo[key].title} main' style='width:100%;max-width:340px;border-radius:18px;box-shadow:0 0 24px #00eaff,0 0 48px #ff7b00;margin-bottom:1.2rem;'>`;
        }
        let imagesHtml = '';
        if (projectInfo[key].images && projectInfo[key].images.length) {
          imagesHtml = `<div class='modal-images'>${projectInfo[key].images.map(img => `<img src='${img}' alt='${projectInfo[key].title} screenshot'>`).join('')}</div>`;
        }
        modalBody.innerHTML = `${mainImgHtml}<h3>${projectInfo[key].title}</h3><p>${projectInfo[key].desc}</p>${imagesHtml}<a href='${projectInfo[key].link}' target='_blank' class='btn btn-cyan'>Play on Itch.io</a>`;
        modal.classList.add('active');
        toggleBodyScroll(true);
      }
    });
  });
  modalClose.addEventListener('click', () => {
    modal.classList.remove('active');
    toggleBodyScroll(false);
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
      toggleBodyScroll(false);
    }
  });
});
