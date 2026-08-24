/* ============================================
   MEMBERS MODULE
   ============================================ */

const MembersModule = (() => {
  const members = [
    {
      id: 'jisoo',
      name: 'Jisoo',
      fullName: 'Kim Ji-soo',
      position: 'Main Vocalist, Visual',
      birthday: 'January 3, 1995',
      nationality: 'South Korean',
      image: 'assets/images/members/jisoo.jpg',
      color: '#ff6b9d',
      shortDesc: 'The elegant visual and powerhouse vocalist of BLACKPINK.',
      bio: 'Kim Ji-soo, known mononymously as Jisoo, is a South Korean singer, actress, and member of BLACKPINK. She is known for her elegant visuals and powerful vocal performances. Beyond music, Jisoo has established herself as a talented actress, starring in the hit K-drama "Snowdrop."',
      funFacts: [
        'Oldest member of BLACKPINK',
        'Known for her unique sense of humor',
        'Actress in the drama "Snowdrop"',
        'Fashion ambassador for Dior'
      ]
    },
    {
      id: 'jennie',
      name: 'Jennie',
      fullName: 'Jennie Kim',
      position: 'Main Rapper, Lead Vocalist',
      birthday: 'January 16, 1996',
      nationality: 'South Korean',
      image: 'assets/images/members/jennie.jpg',
      color: '#ff4081',
      shortDesc: 'The fierce rapper and fashion icon with unmatched stage presence.',
      bio: 'Jennie Kim, known mononymously as Jennie, is a South Korean singer and rapper. She debuted as a member of BLACKPINK and later released her solo single "SOLO" which became a massive hit. Known for her powerful rap skills and fashion influence.',
      funFacts: [
        'First BLACKPINK member to release a solo single',
        'Known as "Human Chanel"',
        'Former trainee on "Showdown"',
        'Solo artist with multiple chart-topping hits'
      ]
    },
    {
      id: 'rose',
      name: 'Rosé',
      fullName: 'Roseanne Park',
      position: 'Main Vocalist, Lead Dancer',
      birthday: 'February 11, 1997',
      nationality: 'Australian-Korean',
      image: 'assets/images/members/rose.jpg',
      color: '#f48fb1',
      shortDesc: 'The angelic vocalist with a one-of-a-kind voice and artistry.',
      bio: 'Roseanne Park, known mononymously as Rosé, is a Korean-Australian singer and dancer. Born in New Zealand and raised in Australia, she brings a unique international perspective to BLACKPINK. Her distinctive vocal tone and guitar skills make her an exceptional artist.',
      funFacts: [
        'Born in New Zealand, raised in Australia',
        'Known for her unique vocal tone',
        'Skilled guitarist',
        'Solo album "R" featured "On The Ground"'
      ]
    },
    {
      id: 'lisa',
      name: 'Lisa',
      fullName: 'Lalisa Manobal',
      position: 'Main Dancer, Lead Rapper, Sub Vocalist',
      birthday: 'March 27, 1997',
      nationality: 'Thai',
      image: 'assets/images/members/lisa.jpg',
      color: '#e91e63',
      shortDesc: 'The unstoppable dancer and global superstar from Thailand.',
      bio: 'Lalisa Manobal, known mononymously as Lisa, is a Thai rapper, singer, and dancer. She is the only non-Korean member of BLACKPINK and has become one of the most followed K-pop idols on social media. Her dancing skills and charismatic performances have earned her global recognition.',
      funFacts: [
        'Only Thai member of BLACKPINK',
        'Most followed K-pop idol on Instagram',
        'Fluent in 4 languages',
        'Solo debut with "LALISA" and "MONEY"'
      ]
    }
  ];

  function init() {
    renderMembers();
    setupModal();
  }

  function renderMembers() {
    const grid = document.getElementById('members-grid');
    if (!grid) return;

    grid.innerHTML = members.map((member, index) => `
      <div class="card member-card reveal" data-member="${member.id}" style="transition-delay: ${index * 0.1}s">
        <div class="card-image">
          <img src="${member.image}" 
               alt="${member.name} - ${member.position}" 
               loading="lazy"
               data-fallback-color="${member.color}"
               data-fallback-text="${member.name}"
               onerror="handleImageError(this, '${member.color}', '${member.name}')"
          />
          <div class="placeholder-img" style="display:none; background: linear-gradient(135deg, ${member.color}33, ${member.color}11);">
            ${member.name.charAt(0)}
          </div>
          <span class="card-badge">${member.position.split(',')[0]}</span>
          <div class="card-overlay">
            <span class="card-overlay-text">View Profile →</span>
          </div>
        </div>
        <div class="card-body">
          <h3 class="card-title">${member.name}</h3>
          <p class="card-desc">${member.shortDesc}</p>
        </div>
      </div>
    `).join('');

    // Re-observe for reveal
    if (typeof RevealOnScroll !== 'undefined') {
      RevealOnScroll.init();
    }
  }

  function setupModal() {
    const grid = document.getElementById('members-grid');
    if (!grid) return;

    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.member-card');
      if (card) {
        const memberId = card.dataset.member;
        openMemberModal(memberId);
      }
    });
  }

  function openMemberModal(memberId) {
    const member = members.find(m => m.id === memberId);
    if (!member) return;

    const modalContent = document.querySelector('#member-modal .modal');
    if (!modalContent) return;

    modalContent.innerHTML = `
      <button class="modal-close" onclick="ModalManager.close()" aria-label="Close modal"><svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" fill="none" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
      <div class="member-detail-grid">
        <div class="member-detail-image">
          <img src="${member.image}" 
               alt="${member.name}" 
               loading="lazy"
               data-fallback-color="${member.color}"
               data-fallback-text="${member.name}"
               onerror="handleImageError(this, '${member.color}', '${member.name}')"
          />
          <div class="placeholder-img" style="display:none; background: linear-gradient(135deg, ${member.color}44, ${member.color}22); font-size:5rem;">
            ${member.name.charAt(0)}
          </div>
        </div>
        <div class="member-detail-info">
          <h2 class="member-detail-name">${member.name}</h2>
          <p class="member-detail-position">${member.position}</p>
          <p class="member-detail-bio">${member.bio}</p>
          <div class="member-detail-meta">
            <div class="meta-item">
              <p class="meta-label">Full Name</p>
              <p class="meta-value">${member.fullName}</p>
            </div>
            <div class="meta-item">
              <p class="meta-label">Birthday</p>
              <p class="meta-value">${member.birthday}</p>
            </div>
            <div class="meta-item">
              <p class="meta-label">Nationality</p>
              <p class="meta-value">${member.nationality}</p>
            </div>
            <div class="meta-item">
              <p class="meta-label">Position</p>
              <p class="meta-value">${member.position}</p>
            </div>
          </div>
          <div style="margin-top: 20px;">
            <p class="meta-label" style="margin-bottom: 10px;">Fun Facts</p>
            <ul style="list-style: none; padding: 0;">
              ${member.funFacts.map(fact => `
                <li style="padding: 8px 0; border-bottom: 1px solid var(--border-light); font-size: 0.9rem; color: var(--text-secondary); display: flex; align-items: center; gap: 8px;">
                  <span style="color: var(--accent);">✦</span> ${fact}
                </li>
              `).join('')}
            </ul>
          </div>
        </div>
      </div>
    `;

    ModalManager.open('member-modal');
  }

  function getMembers() {
    return members;
  }

  return { init, getMembers, openMemberModal };
})();

document.addEventListener('DOMContentLoaded', () => {
  MembersModule.init();
});
