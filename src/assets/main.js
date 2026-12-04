const THEME_STORAGE_KEY = 'theme';

setUpThemeToggle();
setUpCopyButtons();
setUpRevealButtons();

function setUpThemeToggle() {
	const button = document.querySelector('.theme-toggle');
	const root = document.documentElement;

	function updateLabel() {
		const otherTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
		button.setAttribute('aria-label', `Switch to ${otherTheme} theme`);
	}

	button.addEventListener('click', () => {
		root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
		try {
			localStorage.setItem(THEME_STORAGE_KEY, root.dataset.theme);
		} catch {
			// Storage can be blocked. The theme still changes for this visit.
		}
		updateLabel();
	});

	updateLabel();
}

// A button that copies its data-copy text, such as the feed address on the
// Subscribe page. It stays hidden where the browser can't copy.
function setUpCopyButtons() {
	if (!navigator.clipboard) {
		return;
	}

	for (const button of document.querySelectorAll('.copy-button')) {
		button.hidden = false;
		button.addEventListener('click', async () => {
			try {
				await navigator.clipboard.writeText(button.dataset.copy);
				button.textContent = 'Copied';
			} catch {
				button.textContent = 'Select the address to copy it';
			}
		});
	}
}

// A button that shows and hides the element named in its aria-controls, such
// as the answer in a note's key point. Without this script the answer stays
// visible and the button stays hidden.
function setUpRevealButtons() {
	for (const button of document.querySelectorAll('.reveal-button')) {
		const answer = document.getElementById(button.getAttribute('aria-controls'));

		function show(isShown) {
			answer.hidden = !isShown;
			button.setAttribute('aria-expanded', String(isShown));
			button.textContent = isShown ? 'Hide answer' : 'Show answer';
		}

		button.hidden = false;
		button.addEventListener('click', () => show(answer.hidden));
		show(false);
	}
}
