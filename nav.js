
(function() {
    const side = document.getElementById('side');
    if (!side) return;

    const file = location.pathname.split('/').pop() || 'index.html';
    const user = typeof Account !== 'undefined' ? Account.current() : null;

    function link(h, t, extra = '') {
        const target = h.split('?')[0];
        return `<a href="${h}" class="${file === target ? 'on' : ''} ${extra}">${t}</a>`;
    }

    side.innerHTML = `
        <a class="brand" href="index.html">
            <img src="quiz_logo.png" alt="Tech Quiz Logo" class="brand-logo">
            Tech Quiz
        </a>

        ${user ? `<div class="user-name">Welcome, ${user.name}</div>` : ''}

        ${link('index.html', 'Home')}

        <small>QUIZ SUBJECTS</small>
        ${link('level.html?s=ds', 'DSA', 'sb')}
        ${link('level.html?s=os', 'Operating Systems', 'sb')}
        ${link('level.html?s=dbms', 'DBMS', 'sb')}

        <small>YOUR SPACE</small>
        ${user
            ? link('dashboard.html', 'Dashboard') +
              link('progress.html', 'Quiz history') +
              link('bookmarks.html', 'Bookmarks') +
              link('leaderboard.html', 'Leaderboard') +
              link('profile.html', 'My profile') +
              link('login.html', 'Switch account') +
              link('signup.html', 'Create another account') +
              link('rulespage.html', 'Guidelines') +
              `<button class="nav-logout" id="navLogout">Log out · ${user.name.split(' ')[0]}</button>`
            : link('rulespage.html', 'Guidelines') +
              link('login.html', 'Log in') +
              link('signup.html', 'Sign up')
        }

        <div class="nav-foot">Practice. Learn. Improve.</div>
    `;

    // Create hamburger button
    const menuBtn = document.createElement('button');
    menuBtn.className = 'mobile-menu-btn';
    menuBtn.innerHTML = '☰';
    menuBtn.setAttribute('aria-label', 'Open menu');
    menuBtn.setAttribute('aria-expanded', 'false');

    // Create background overlay
    const overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';

    document.body.appendChild(menuBtn);
    document.body.appendChild(overlay);

    function openMenu() {
        side.classList.add('mobile-open');
        overlay.classList.add('visible');
        document.body.classList.add('sidebar-active');

        menuBtn.innerHTML = '✕';
        menuBtn.setAttribute('aria-label', 'Close menu');
        menuBtn.setAttribute('aria-expanded', 'true');
    }

    function closeMenu() {
        side.classList.remove('mobile-open');
        overlay.classList.remove('visible');
        document.body.classList.remove('sidebar-active');

        menuBtn.innerHTML = '☰';
        menuBtn.setAttribute('aria-label', 'Open menu');
        menuBtn.setAttribute('aria-expanded', 'false');
    }

    // Toggle sidebar
    menuBtn.addEventListener('click', () => {
        if (side.classList.contains('mobile-open')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Close when clicking outside
    overlay.addEventListener('click', closeMenu);

    // Close after clicking a navigation link
    side.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', closeMenu);
    });

    // Close with Escape key
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeMenu();
    });

    // Close when switching to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 800) closeMenu();
    });

    // Logout
    document.getElementById('navLogout')?.addEventListener('click', () => {
        closeMenu();
        Account.logout();
    });

})();
