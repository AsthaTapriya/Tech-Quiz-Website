const userForBookmarks = Account.requireUser();
if (userForBookmarks) {
	const list = Account.bookmarks();
	const names = {
		ds: 'Data Structures & Algorithms',
		os: 'Operating Systems',
		dbms: 'Database Management Systems'
	};
	const root = document.getElementById('bookmarkList');
	document.getElementById('bookmarkCount').textContent = `${list.length} saved question${list.length===1?'':'s'}`;
	if (!list.length) root.innerHTML = '<div class="card empty-state"><h3>No bookmarks yet</h3><p>Save questions from your result review and they will appear here.</p><a class="btn" href="index.html">Take a quiz</a></div>';
	else root.innerHTML = list.map((q, i) => `<article class="card bookmark-card"><div class="bookmark-meta"><span>${names[q.s]||q.s}</span><span>${q.l}</span></div><h3>${q.questionText}</h3><p><b>Correct answer:</b> ${q.answer}</p><p class="muted">${q.explanation}</p><button class="text-btn remove-bookmark" data-index="${i}">Remove bookmark</button></article>`).join('');
	root.addEventListener('click', e => {
		const b = e.target.closest('[data-index]');
		if (!b) return;
		const q = list[Number(b.dataset.index)];
		Account.toggleBookmark(q);
		location.reload();
	});
}