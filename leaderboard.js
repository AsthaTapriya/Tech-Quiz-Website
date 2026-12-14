const me = Account.requireUser();
if (me) {
	const rows = Account.allHistories().map(({
		user,
		attempts
	}) => ({
		id: user.id,
		name: user.name,
		attempts: attempts.length,
		best: attempts.length ? Math.max(...attempts.map(a => Math.round(a.ok / a.N * 100))) : 0,
		average: attempts.length ? Math.round(attempts.reduce((s, a) => s + a.ok / a.N * 100, 0) / attempts.length) : 0
	})).filter(x => x.attempts).sort((a, b) => b.best - a.best || b.average - a.average || b.attempts - a.attempts);
	document.getElementById('leaderRows').innerHTML = rows.length ? rows.map((r, i) => `<tr class="${r.id===me.id?'current-user':''}"><td>${i+1}</td><td>${r.name}${r.id===me.id?' (you)':''}</td><td>${r.best}%</td><td>${r.average}%</td><td>${r.attempts}</td></tr>`).join('') : '<tr><td colspan="5">No scores yet. Complete a quiz to appear here.</td></tr>';
}