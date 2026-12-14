const user = Account.requireUser();
if (user) {
	const history = Account.history();
	const subjects = {
		ds: 'Data Structures & Algorithms',
		os: 'Operating Systems',
		dbms: 'DBMS'
	};
	const total = history.length;
	const avg = total ? Math.round(history.reduce((s, a) => s + (a.N ? a.ok / a.N * 100 : 0), 0) / total) : 0;
	const best = total ? Math.max(...history.map(a => Math.round(a.ok / a.N * 100))) : 0;
	document.getElementById('welcome').textContent = `Welcome back, ${user.name.split(' ')[0]}!`;
	document.getElementById('dashStats').innerHTML = [
		['Quizzes completed', total],
		['Average score', `${avg}%`],
		['Personal best', `${best}%`],
		['Questions answered', history.reduce((s, a) => s + (a.N || 0), 0)]
	].map(([k, v]) => `<article class="metric card"><span>${k}</span><strong>${v}</strong></article>`).join('');
	const labels = history.map((a, i) => `Attempt ${i+1}`);
	const scores = history.map(a => Math.round(a.ok / a.N * 100));
	const subjectScores = ['ds', 'os', 'dbms'].map(s => {
		const arr = history.filter(a => a.s === s);
		return arr.length ? Math.round(arr.reduce((n, a) => n + a.ok / a.N * 100, 0) / arr.length) : 0;
	});
	const difficultyTotals = ['easy', 'medium', 'hard'].map(level => history.reduce((sum, attempt) => {
		const stat = attempt.difficultyStats && attempt.difficultyStats[level];
		if (stat) return {
			correct: sum.correct + stat.correct,
			total: sum.total + stat.total
		};
		if (attempt.l === level) return {
			correct: sum.correct + attempt.ok,
			total: sum.total + attempt.N
		};
		return sum;
	}, {
		correct: 0,
		total: 0
	}));
	const difficultyHasAttempts = difficultyTotals.some(stat => stat.total > 0);
	const difficultyScores = difficultyTotals.map(stat => stat.total ? Math.round(stat.correct / stat.total * 100) : 0);
	const common = {
		responsive: true,
		maintainAspectRatio: false,
		plugins: {
			legend: {
				labels: {
					color: '#cbd5e1'
				}
			}
		},
		scales: {
			x: {
				ticks: {
					color: '#9aa3b8'
				},
				grid: {
					color: '#26324a'
				}
			},
			y: {
				beginAtZero: true,
				max: 100,
				ticks: {
					color: '#9aa3b8',
					callback: v => v + '%'
				},
				grid: {
					color: '#26324a'
				}
			}
		}
	};
	new Chart(document.getElementById('trendChart'), {
		type: 'line',
		data: {
			labels: labels.length ? labels : ['No attempts yet'],
			datasets: [{
				label: 'Score',
				data: scores.length ? scores : [0],
				borderColor: '#b66ad0',
				backgroundColor: 'rgba(182,106,208,.15)',
				fill: true,
				tension: .35
			}]
		},
		options: common
	});
	new Chart(document.getElementById('subjectChart'), {
		type: 'bar',
		data: {
			labels: ['DSA', 'Operating Systems', 'DBMS'],
			datasets: [{
				label: 'Average score',
				data: subjectScores,
				backgroundColor: ['#58b99a', '#b66ad0', '#e3b45c'],
				borderRadius: 7
			}]
		},
		options: common
	});
	new Chart(document.getElementById('levelChart'), {
		type: 'doughnut',
		data: {
			labels: ['Easy', 'Medium', 'Hard'],
			datasets: [{
				data: difficultyHasAttempts ? difficultyScores : [1, 1, 1],
				backgroundColor: ['#58b99a', '#e3b45c', '#df7180'],
				borderWidth: 0
			}]
		},
		options: {
			responsive: true,
			maintainAspectRatio: false,
			plugins: {
				legend: {
					position: 'bottom',
					labels: {
						color: '#cbd5e1'
					}
				},
				tooltip: {
					callbacks: {
						label: c => difficultyHasAttempts ? `${c.label}: ${c.raw}%` : 'No attempts yet'
					}
				}
			}
		}
	});
	const latest = history.slice(-5).reverse();
	document.getElementById('recentAttempts').innerHTML = latest.length ? latest.map(a => `<tr><td>${new Date(a.d).toLocaleDateString()}</td><td>${subjects[a.s]||a.s}</td><td>${a.l}</td><td>${a.ok}/${a.N}</td><td>${Math.round(a.ok/a.N*100)}%</td></tr>`).join('') : '<tr><td colspan="5">No quiz attempts yet. Take your first quiz!</td></tr>';
}