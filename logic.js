// Quiz runner for independent topic banks and subject-level final quizzes.
const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const subjectId = params.get("s");
const subject = getSubjectBank(subjectId);
const topicId = params.get("topic");
const isFinal = params.get("mode") === "final";
const topic = subject && subject.topics.find(t => t.id === topicId);
const isValid = subject && (isFinal || topic);
const MIX = {
	easy: 8,
	medium: 9,
	hard: 8
};
const PER_QUESTION_SECONDS = 60;

if (!isValid) {
	location.replace("index.html");
} else {
	const shuffle = list => {
		const copy = list.slice();
		for (let i = copy.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[copy[i], copy[j]] = [copy[j], copy[i]];
		}
		return copy;
	};

	function buildFinalQuestions() {
		// Cover every topic at least once, then fill remaining slots from shuffled topics.
		const targetCount = Math.min(25, subject.topics.reduce((sum, item) => sum + item.questions.length, 0));
		const topicOrder = shuffle(subject.topics);
		const topicSlots = topicOrder.slice();
		while (topicSlots.length < targetCount) {
			topicSlots.push(...shuffle(subject.topics).slice(0, targetCount - topicSlots.length));
		}

		// Keep the subject final quiz balanced: 8 Easy, 9 Medium and 8 Hard.
		const difficultyPlan = shuffle(
			Object.entries(MIX).flatMap(([difficulty, count]) => Array(count).fill(difficulty))
		).slice(0, targetCount);

		const usedQuestions = new Map();
		const chosen = topicSlots.map((selectedTopic, index) => {
			const difficulty = difficultyPlan[index];
			const used = usedQuestions.get(selectedTopic.id) || new Set();
			const matching = selectedTopic.questions
				.map((q, bankIndex) => ({
					q,
					bankIndex
				}))
				.filter(item => item.q[4] === difficulty && !used.has(item.bankIndex));
			const selected = matching[Math.floor(Math.random() * matching.length)];
			used.add(selected.bankIndex);
			usedQuestions.set(selectedTopic.id, used);
			return {
				data: selected.q,
				topicId: selectedTopic.id,
				topicName: selectedTopic.name,
				bankIndex: selected.bankIndex
			};
		});
		return shuffle(chosen);
	}

	const questionItems = isFinal ?
		buildFinalQuestions() :
		shuffle(topic.questions.map((q, index) => ({
			data: q,
			topicId: topic.id,
			topicName: topic.name,
			bankIndex: index
		})));
	const questions = questionItems.map(item => item.data);
	const total = questions.length;
	const totalSeconds = total * PER_QUESTION_SECONDS;
	const answers = Array(total).fill(-1);
	const marked = Array(total).fill(false);
	const seen = Array(total).fill(false);
	let current = 0,
		secondsLeft = totalSeconds,
		timer = null,
		running = false;
	const user = Account.current();
	let userName = user ? user.name : "";

	if (!user) {
		location.href = "login.html?next=" + encodeURIComponent("quiz.html" + location.search);
	} else {
		$("name").value = userName;
		$("name").readOnly = true;
	}

	const title = isFinal ? subject.name + " — Final Quiz" : subject.name + " — " + topic.name;
	const quizType = isFinal ? "Final Quiz" : topic.name;
	const fmt = seconds => String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0");
	const quizUrl = isFinal ?
		`quiz.html?s=${subjectId}&mode=final` :
		`quiz.html?s=${subjectId}&topic=${topicId}`;

	$("st").textContent = title;
	$("si").textContent = `${total} questions · ${fmt(totalSeconds)} minutes. Questions are shuffled on every attempt.`;
	$("title").textContent = title;

	$("go").onclick = () => {
		if (!Account.current()) {
			$("err").textContent = "Please log in to begin.";
			return;
		}
		$("start").hidden = true;
		$("exam").hidden = false;
		running = true;
		timer = setInterval(() => {
			secondsLeft--;
			$("timer").textContent = fmt(secondsLeft);
			$("timer").classList.toggle("low", secondsLeft <= 60);
			if (secondsLeft <= 0) finish();
		}, 1000);
		$("timer").textContent = fmt(secondsLeft);
		showQuestion(0);
	};

	function showQuestion(index) {
		current = index;
		seen[index] = true;
		const q = questions[index];
		$("qno").textContent = `Question ${index + 1} of ${total}` +
			(isFinal ? ` · ${questionItems[index].topicName}` : "");
		$("qtext").textContent = q[0];
		$("opts").innerHTML = "";
		q[1].forEach((option, optionIndex) => {
			const label = document.createElement("label");
			label.className = "opt" + (answers[index] === optionIndex ? " sel" : "");
			label.innerHTML = '<input type="radio" name="o"><b>' + "ABCD" [optionIndex] + '</b><span></span>';
			label.querySelector("input").checked = answers[index] === optionIndex;
			label.querySelector("span").textContent = option;
			label.onclick = () => {
				answers[index] = optionIndex;
				showQuestion(index);
			};
			$("opts").appendChild(label);
		});
		$("mark").textContent = marked[index] ? "Unmark review" : "Mark for review";
		$("prev").disabled = index === 0;
		$("next").textContent = index === total - 1 ? "Save" : "Save & next";
		renderPalette();
	}

	function renderPalette() {
		$("pal").innerHTML = "";
		questions.forEach((_, index) => {
			const button = document.createElement("button");
			button.textContent = index + 1;
			button.className = "pb " +
				(marked[index] ? (answers[index] > -1 ? "mka" : "mk") :
					answers[index] > -1 ? "an" : seen[index] ? "na" : "") +
				(index === current ? " cur" : "");
			button.onclick = () => showQuestion(index);
			$("pal").appendChild(button);
		});
		const answered = answers.filter(value => value > -1).length;
		$("cnt").textContent = `${answered} answered, ${marked.filter(Boolean).length} marked, ${total - answered} not answered`;
	}

	$("next").onclick = () => showQuestion(Math.min(current + 1, total - 1));
	$("prev").onclick = () => showQuestion(Math.max(current - 1, 0));
	$("clear").onclick = () => {
		answers[current] = -1;
		showQuestion(current);
	};
	$("mark").onclick = () => {
		marked[current] = !marked[current];
		showQuestion(current);
	};
	$("submit").onclick = () => {
		const unanswered = answers.filter(value => value === -1).length;
		$("mtxt").textContent = unanswered ?
			`${unanswered} question(s) are unanswered and will be marked incorrect. Submit anyway?` :
			"Submit your test now?";
		$("modal").hidden = false;
	};
	$("no").onclick = () => {
		$("modal").hidden = true;
	};
	$("yes").onclick = finish;
	window.addEventListener("beforeunload", event => {
		if (running) {
			event.preventDefault();
			event.returnValue = "";
		}
	});

	function finish() {
		if (!running) return;
		running = false;
		clearInterval(timer);
		$("modal").hidden = true;
		$("exam").hidden = true;

		const correct = questions.filter((q, i) => answers[i] === q[2]).length;
		const unanswered = answers.filter(value => value === -1).length;
		const incorrect = total - correct - unanswered;
		const percentage = Math.round(correct / total * 100);
		const accuracy = total - unanswered ? Math.round(correct / (total - unanswered) * 100) : 0;
		const used = totalSeconds - Math.max(secondsLeft, 0);
		const verdict = percentage >= 80 ?
			"Excellent work. Keep practising to retain your progress." :
			percentage >= 50 ?
			"Good effort. Review the questions you missed below." :
			"Keep practising. Review the explanations and try again.";

		const attemptLevel = isFinal ? "Final Quiz" : topic.name;
		Account.saveAttempt({
			n: userName,
			s: subjectId,
			l: attemptLevel,
			topicId: isFinal ? "" : topicId,
			mode: isFinal ? "final" : "topic",
			ok: correct,
			N: total,
			d: Date.now(),
			used,
			correct,
			incorrect,
			unanswered,
			difficultyStats: ["easy", "medium", "hard"].reduce((stats, level) => {
				const indices = questions.map((q, i) => q[4] === level ? i : -1).filter(i => i >= 0);
				stats[level] = {
					total: indices.length,
					correct: indices.filter(i => answers[i] === questions[i][2]).length
				};
				return stats;
			}, {})
		});

		let html = '<div class="rc"><h1>Result: ' + escapeHtml(userName) + '</h1>' +
			'<p class="sub">' + escapeHtml(title) + '</p>' +
			'<div class="score"><div class="ring" style="--p:' + percentage + '"><span>' + correct + '/' + total + '</span></div><p>' + verdict + '</p></div>' +
			'<div class="stats">' + [
				["Score", percentage + "%"],
				["Correct", correct],
				["Incorrect", incorrect],
				["Unanswered", unanswered],
				["Accuracy", accuracy + "%"],
				["Time used", fmt(used) + " / " + fmt(totalSeconds)]
			]
			.map(item => '<div><b>' + item[1] + '</b><span>' + item[0] + '</span></div>').join("") +
			'</div><div class="acts"><a href="' + quizUrl + '">Retry</a>' +
			'<a href="level.html?s=' + subjectId + '">All topics</a>' +
			'<a href="index.html">Home</a></div><h2>Answer review</h2>';

		questions.forEach((q, index) => {
			const status = answers[index] === -1 ? "skip" : answers[index] === q[2] ? "good" : "bad";
			const item = questionItems[index];
			const bankIndex = item.bankIndex;
			const bookmarkKey = `${subjectId}|${item.topicId}|${bankIndex}`;
			html += '<div class="rv ' + status + '">' +
				'<p><b>Q' + (index + 1) + '.</b> ' + escapeHtml(q[0]) + '</p>' +
				(isFinal ? '<p class="muted">Topic: ' + escapeHtml(item.topicName) + '</p>' : '') +
				'<p>Your answer: ' + (answers[index] === -1 ? "Not answered" : escapeHtml(q[1][answers[index]])) + '</p>' +
				(status === "good" ? "" : '<p>Correct answer: ' + escapeHtml(q[1][q[2]]) + '</p>') +
				'<p class="ex">' + escapeHtml(q[3]) + '</p>' +
				'<button class="text-btn result-bookmark" data-q="' + index + '">☆ Save question</button></div>';
		});

		$("result").innerHTML = html + '</div>';
		$("result").hidden = false;
		document.querySelectorAll(".result-bookmark").forEach(button => {
			const index = Number(button.dataset.q);
			const item = questionItems[index];
			const bankIndex = item.bankIndex;
			const bookmark = {
				s: subjectId,
				l: item.topicName,
				topicId: item.topicId,
				question: bankIndex ?? item.data[0],
				questionText: item.data[0],
				answer: item.data[1][item.data[2]],
				explanation: item.data[3]
			};
			const existing = Account.bookmarks().some(saved =>
				saved.s === bookmark.s && saved.topicId === bookmark.topicId &&
				saved.question === bookmark.question
			);
			if (existing) button.textContent = "★ Saved";
			button.onclick = () => {
				const added = Account.toggleBookmark(bookmark);
				button.textContent = added ? "★ Saved" : "☆ Save question";
			};
		});
		scrollTo(0, 0);
	}

	function escapeHtml(value) {
		return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;")
			.replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
	}
}