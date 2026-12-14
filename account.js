/* Frontend-only demo accounts. Do not use this storage model for real authentication. */
const Account = (() => {
	const USERS_KEY = 'techQuizUsers';
	const CURRENT_KEY = 'techQuizCurrentUser';
	const read = (key, fallback) => {
		try {
			return JSON.parse(localStorage.getItem(key)) ?? fallback;
		} catch {
			return fallback;
		}
	};
	const users = () => read(USERS_KEY, []);
	const current = () => read(CURRENT_KEY, null);
	const historyKey = id => `quizHistory_${id}`;
	const bookmarkKey = id => `quizBookmarks_${id}`;
	async function hashPassword(password, salt) {
		if (!crypto.subtle) throw new Error('Please open this project using VS Code Live Server or localhost.');
		const enc = new TextEncoder();
		const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
		const bits = await crypto.subtle.deriveBits({
			name: 'PBKDF2',
			salt: enc.encode(salt),
			iterations: 120000,
			hash: 'SHA-256'
		}, key, 256);
		return Array.from(new Uint8Array(bits), b => b.toString(16).padStart(2, '0')).join('');
	}
	async function signup(name, email, password) {
		const list = users();
		email = email.trim().toLowerCase();
		if (list.some(u => u.email === email)) throw new Error('An account with this email already exists.');
		const salt = crypto.getRandomValues(new Uint8Array(16));
		const saltText = Array.from(salt, b => b.toString(16).padStart(2, '0')).join('');
		const user = {
			id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random()),
			name: name.trim(),
			email,
			salt: saltText,
			passwordHash: await hashPassword(password, saltText),
			joinedAt: Date.now()
		};
		list.push(user);
		localStorage.setItem(USERS_KEY, JSON.stringify(list));
		// Preserve anonymous attempts from the original version for the first account.
		if (list.length === 1) {
			const legacy = read('quizHistory', null);
			if (Array.isArray(legacy) && legacy.length) localStorage.setItem(historyKey(user.id), JSON.stringify(legacy));
		}
		localStorage.setItem(CURRENT_KEY, JSON.stringify({
			id: user.id,
			name: user.name,
			email: user.email,
			joinedAt: user.joinedAt
		}));
		return user;
	}
	async function login(email, password) {
		const user = users().find(u => u.email === email.trim().toLowerCase());
		if (!user || await hashPassword(password, user.salt) !== user.passwordHash) throw new Error('Invalid email or password.');
		localStorage.setItem(CURRENT_KEY, JSON.stringify({
			id: user.id,
			name: user.name,
			email: user.email,
			joinedAt: user.joinedAt
		}));
		return user;
	}

	function logout() {
		localStorage.removeItem(CURRENT_KEY);
		location.href = 'login.html';
	}

	function requireUser() {
		const user = current();
		if (!user) {
			location.href = 'login.html?next=' + encodeURIComponent(location.pathname.split('/').pop() + location.search);
			return null;
		}
		return user;
	}

	function history() {
		const u = current();
		return u ? read(historyKey(u.id), []) : [];
	}

	function saveAttempt(attempt) {
		const u = current();
		if (!u) return;
		const h = read(historyKey(u.id), []);
		h.push({
			...attempt,
			userId: u.id
		});
		localStorage.setItem(historyKey(u.id), JSON.stringify(h));
	}

	function bookmarks() {
		const u = current();
		return u ? read(bookmarkKey(u.id), []) : [];
	}

	function toggleBookmark(item) {
		const u = current();
		if (!u) return false;
		const list = bookmarks();
		const key = `${item.s}|${item.l}|${item.question}`;
		const i = list.findIndex(x => `${x.s}|${x.l}|${x.question}` === key);
		if (i >= 0) list.splice(i, 1);
		else list.push({
			...item,
			savedAt: Date.now()
		});
		localStorage.setItem(bookmarkKey(u.id), JSON.stringify(list));
		return i < 0;
	}

	function allUsers() {
		return users().map(({
			id,
			name,
			email,
			joinedAt
		}) => ({
			id,
			name,
			email,
			joinedAt
		}));
	}

	function allHistories() {
		return allUsers().map(u => ({
			user: u,
			attempts: read(historyKey(u.id), [])
		}));
	}
	return {
		current,
		signup,
		login,
		logout,
		requireUser,
		history,
		saveAttempt,
		bookmarks,
		toggleBookmark,
		allUsers,
		allHistories
	};
})();