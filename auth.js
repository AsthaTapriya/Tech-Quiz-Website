const form = document.getElementById('authForm');
const errorBox = document.getElementById('authError');
const isSignup = document.body.dataset.mode === 'signup';
console.log("Mode:", document.body.dataset.mode);
console.log("isSignup:", isSignup);
form.addEventListener('submit', async e =>
{
	e.preventDefault();
	console.log("SIGNUP FORM SUBMITTED");
	errorBox.textContent = '';
	const name = document.getElementById('name')?.value.trim();
	const email = document.getElementById('email').value.trim();
	const password = document.getElementById('password').value;
	try
	{
		if (isSignup)
		{
			if (password.length < 8) throw new Error('Use a password with at least 8 characters.');
			await Account.signup(name, email, password);
		}
		else await Account.login(email, password);
		const next = new URLSearchParams(location.search).get('next');
		location.href = next && !next.includes('://') ? next : 'dashboard.html';
	}
	catch (err)
	{
		errorBox.textContent = err.message || 'Something went wrong.';
	}
});