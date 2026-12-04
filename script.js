// Wanderly: simple front-end interactions (demo only)
document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('regName').value.trim();
      const email = document.getElementById('regEmail').value.trim();
      const password = document.getElementById('regPassword').value;
      if (password.length < 6) return;
      // Demo only: account details are stored in this browser, not on a secure server.
      localStorage.setItem('wanderlyUser', JSON.stringify({ name, email, password }));
      document.getElementById('registerMessage').textContent = 'Account created! You can now log in.';
      registerForm.reset();
    });
  }

  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const savedUser = JSON.parse(localStorage.getItem('wanderlyUser') || 'null');
      const email = document.getElementById('loginEmail').value.trim();
      const password = document.getElementById('loginPassword').value;
      const message = document.getElementById('loginMessage');
      if (savedUser && savedUser.email === email && savedUser.password === password) {
        message.textContent = `Welcome back, ${savedUser.name}! Your demo login worked.`;
      } else {
        message.textContent = 'Account not found. Please register first or check your details.';
      }
    });
  }

  const tripForm = document.getElementById('tripForm');
  const activityForm = document.getElementById('activityForm');
  let currentDays = 3;
  if (tripForm) {
    const params = new URLSearchParams(window.location.search);
    const place = params.get('place');
    if (place) document.getElementById('destination').value = place;
    tripForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const destination = document.getElementById('destination').value.trim();
      currentDays = Number(document.getElementById('days').value);
      const start = document.getElementById('startDate').value;
      const style = document.getElementById('travelStyle').value;
      document.getElementById('tripTitle').textContent = destination + ' getaway';
      document.getElementById('tripMeta').textContent = `${currentDays} days · ${style} · Starts ${start}`;
      const list = document.getElementById('itineraryList');
      list.innerHTML = '';
      for (let i = 1; i <= currentDays; i++) {
        const card = document.createElement('div');
        card.className = 'day-card';
        card.innerHTML = `<strong>Day ${i} · ${i === 1 ? 'Arrival & explore' : i === currentDays ? 'Last moments' : 'Discover more'}</strong><div class="activity-item">${i === 1 ? 'Arrive, settle in and explore nearby.' : i === currentDays ? 'Enjoy a relaxed morning and head home.' : 'Visit a local highlight and try something new.'}</div>`;
        list.appendChild(card);
      }
      document.getElementById('activity').focus();
    });
  }
  if (activityForm) {
    activityForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const input = document.getElementById('activity');
      const value = input.value.trim();
      if (!value) return;
      const list = document.getElementById('itineraryList');
      if (list.querySelector('.empty-state')) {
        alert('Create your trip outline first.');
        return;
      }
      const item = document.createElement('div');
      item.className = 'activity-item';
      item.textContent = value;
      const cards = list.querySelectorAll('.day-card');
      (cards[cards.length - 1] || list).appendChild(item);
      input.value = '';
    });
  }
});