const profileUser = Account.requireUser();
if (profileUser) {
	const h = Account.history();
	document.getElementById('profileName').textContent = profileUser.name;
	document.getElementById('profileEmail').textContent = profileUser.email;
	document.getElementById('joined').textContent = new Date(profileUser.joinedAt || Date.now()).toLocaleDateString();
	document.getElementById('profileQuizzes').textContent = h.length;
	document.getElementById('profileBookmarks').textContent = Account.bookmarks().length;
	document.getElementById('profileAverage').textContent = h.length ? Math.round(h.reduce((s, a) => s + a.ok / a.N * 100, 0) / h.length) + '%' : '—';
}