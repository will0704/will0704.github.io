let savedTheme;
try { savedTheme = localStorage.getItem('portfolio-theme'); } catch {}
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const themeToggle = document.querySelector('.theme-toggle');
const navbar = document.querySelector('.navbar');
const applyTheme = (theme) => { document.documentElement.dataset.theme = theme; themeToggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`); themeToggle.title = themeToggle.getAttribute('aria-label'); themeToggle.querySelector('span').textContent = theme === 'dark' ? '☼' : '☾'; };
applyTheme(savedTheme === 'light' ? 'light' : 'dark');
themeToggle.addEventListener('click', () => { playCyberKeyClick('confirm'); const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('portfolio-theme', nextTheme); } catch {} const updateTheme = () => applyTheme(nextTheme); if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { updateTheme(); return; } const buttonRect = themeToggle.getBoundingClientRect(); const originX = buttonRect.left + buttonRect.width / 2; const originY = buttonRect.top + buttonRect.height / 2; const radius = Math.hypot(Math.max(originX, window.innerWidth - originX), Math.max(originY, window.innerHeight - originY)); document.documentElement.style.setProperty('--theme-origin-x', `${originX}px`); document.documentElement.style.setProperty('--theme-origin-y', `${originY}px`); document.documentElement.style.setProperty('--theme-reveal-radius', `${radius}px`); document.startViewTransition(updateTheme); });
document.documentElement.classList.add('js');
const skillDescriptions = {
	HTML: 'Semantic building blocks for accessible, responsive interfaces.',
	Java: 'Object-oriented application development and strong typing for reliable systems.',
	CSS: 'Layout, animation, and visual systems that make every screen feel intentional.',
	Kotlin: 'Modern, concise development for Android and multiplatform experiences.',
	TypeScript: 'Typed application code for interfaces that are easier to maintain as a project grows.',
	JavaScript: 'The interaction layer behind dynamic web experiences and application logic.',
	Python: 'A practical foundation for APIs, automation, data work, and intelligent features.',
	PHP: 'Server-side development for dependable web applications and administration tools.',
	Flutter: 'Cross-platform product interfaces from a single expressive codebase.',
	React: 'Composable interfaces for responsive dashboards and product workflows.',
	Tailwind: 'Utility-first styling for fast, consistent interface systems.',
	Django: 'A structured Python web framework for secure, maintainable backends.',
	FastAPI: 'High-performance Python APIs with clear contracts and validation.',
	Vite: 'A fast development and build tool for modern frontend projects.',
	Laravel: 'A focused PHP framework for expressive web application backends.',
	'Chart.js': 'Clear, responsive visualizations for turning data into decisions.',
	'Compose Multiplatform': 'Declarative UI development across Android and desktop platforms.',
	MySQL: 'Relational data storage for structured application workflows.',
	MongoDB: 'Flexible document storage for fast-moving application data.',
	Git: 'Version control for making experiments safe and collaboration traceable.',
	GitHub: 'The home for source code, collaboration, and project delivery.',
	Postman: 'A practical workspace for designing and testing APIs.',
	Figma: 'Collaborative interface design and product exploration.',
	'VS Code': 'A focused development environment for building and refining software.',
	'Google Cloud': 'Cloud infrastructure and services for shipping applications.',
	Unity: 'Interactive 3D development for games, worlds, and immersive experiences.'
};
const spotlight = document.querySelector('.skills-spotlight');
const spotlightIcon = spotlight.querySelector('.holo-logo');
const spotlightTitle = spotlight.querySelector('h3');
const spotlightDescription = spotlight.querySelector('.spotlight-description');
const spotlightProjects = spotlight.querySelector('.spotlight-project-list');
const skillItems = [...document.querySelectorAll('.skill-item')];
const projectCards = [...document.querySelectorAll('.card')];
const projectYears = ['2026', '2025', '2025', '2025', 'Additional', 'Additional', 'Additional'];
const projectImages = { Avelon: 'images/optimized/avelon-1440.webp', AnchorWatch: 'images/optimized/anchorwatch-512.webp', BrightSteps: 'images/optimized/brightsteps-512.webp', 'PHINMA Education Wide Evaluation System': 'images/optimized/phinmawide-512.webp', PuTask: 'images/optimized/putask-230.webp', ReviewKita: 'images/optimized/reviewkita-512.webp', Lurk: 'images/optimized/lurk-1440.webp' };
let cyberAudioContext = null;
let lastCyberClick = 0;
const playCyberKeyClick = (kind = 'activate') => {
	if (reduceMotion || !navigator.userActivation?.hasBeenActive) return;
	const now = performance.now();
	if (kind === 'activate') {
		if (now - lastCyberClick < 70) return;
		lastCyberClick = now;
	}
	const AudioContext = window.AudioContext || window.webkitAudioContext;
	if (!AudioContext) return;
	cyberAudioContext ||= new AudioContext();
	if (cyberAudioContext.state === 'suspended') cyberAudioContext.resume().catch(() => {});
	const start = cyberAudioContext.currentTime;
	const hover = kind === 'activate';
	const tail = kind === 'close' ? .085 : hover ? .062 : .047;
	const voice = (type, from, to, volume, duration, shape) => {
		const oscillator = cyberAudioContext.createOscillator();
		const filter = cyberAudioContext.createBiquadFilter();
		const envelope = cyberAudioContext.createGain();
		oscillator.type = type;
		oscillator.frequency.setValueAtTime(from, start);
		oscillator.frequency.exponentialRampToValueAtTime(to, start + duration * .75);
		filter.type = 'bandpass';
		filter.frequency.setValueAtTime(shape, start);
		filter.frequency.exponentialRampToValueAtTime(Math.max(120, shape * .48), start + duration);
		filter.Q.setValueAtTime(hover ? 1.15 : 1.8, start);
		envelope.gain.setValueAtTime(.0001, start);
		envelope.gain.exponentialRampToValueAtTime(volume, start + .002);
		envelope.gain.exponentialRampToValueAtTime(.0001, start + duration);
		oscillator.connect(filter);
		filter.connect(envelope);
		envelope.connect(cyberAudioContext.destination);
		oscillator.start(start);
		oscillator.stop(start + duration + .004);
	};
	if (hover) {
		voice('triangle', 510, 205, .016, tail, 1900);
		voice('sine', 1500, 720, .006, .032, 2650);
		return;
	}
	voice('square', kind === 'close' ? 620 : 880, kind === 'close' ? 150 : kind === 'confirm' ? 520 : 260, kind === 'close' ? .022 : .018, tail, kind === 'close' ? 1100 : 1600);
};
['pointerdown', 'keydown'].forEach((eventName) => document.addEventListener(eventName, () => {
	if (cyberAudioContext?.state === 'suspended') cyberAudioContext.resume().catch(() => {});
}, { once: true }));
document.addEventListener('click', (event) => {
	const target = event.target.closest ? event.target : event.target.parentElement;
	if (!target) return;
	if (target.closest('.modal-close') || target.classList?.contains('project-modal')) {
		playCyberKeyClick('close');
		return;
	}
	if (target.closest('.card') || target.closest('.button-link') || target.closest('.certification-card') || target.closest('.theme-toggle') || target.closest('.menu a') || target.closest('.navbar .brand') || target.closest('.contact-details a') || target.closest('.home-socials a')) {
		playCyberKeyClick(target.closest('.card') ? 'confirm' : 'activate');
	}
}, true);
const projectPreviews = new Map();
projectCards.forEach((card, index) => {
	const title = card.querySelector('h2').textContent.trim();
	const id = 'project-' + (index + 1);
	card.id = id;
	for (const tag of card.querySelectorAll('.card-tags span')) {
		const key = tag.textContent.trim().toLowerCase();
		if (!projectPreviews.has(key)) projectPreviews.set(key, []);
		projectPreviews.get(key).push({ title, id, thumbnail: card.dataset.thumbnail });
	}
});

const defaultSkill = skillItems.find((skill) => skill.textContent.trim() === 'HTML');
const techWall = spotlight.querySelector('.tech-wall');
const techStage = spotlight.querySelector('.tech-stage');
const projection = spotlight.querySelector('.tech-projection');
const tiles = new Map();
let selectedSkill;
let projectedTile;

function makeLogo(skill) {
	const logo = skill.querySelector('svg');
	if (logo) return logo.cloneNode(true);
	const mark = document.createElement('span');
	mark.className = 'concept-mark';
	mark.textContent = '◇';
	return mark;
}

function selectSkill(skill) {
	if (selectedSkill === skill) return;
	for (const item of [selectedSkill, skill]) {
		if (!item) continue;
		const selected = item === skill;
		item.classList.toggle('is-selected', selected);
		item.setAttribute('aria-pressed', String(selected));
		tiles.get(item).classList.toggle('is-selected', selected);
		tiles.get(item).setAttribute('aria-pressed', String(selected));
	}
	selectedSkill = skill;
	const name = skill.textContent.trim();
	spotlightTitle.textContent = name;
	spotlightDescription.textContent = skillDescriptions[name] || 'A useful part of the toolkit behind my web, mobile, and data projects.';
	spotlightIcon.replaceChildren(makeLogo(skill));
	const matches = projectPreviews.get(name.toLowerCase()) || [];
	const links = matches.map(({ title, id, thumbnail }) => {
		const link = document.createElement('a');
		link.className = 'spotlight-project-link';
		link.href = '#' + id;
		const image = new Image(42, 30);
		image.loading = 'lazy';
		image.decoding = 'async';
		image.alt = '';
		image.src = thumbnail;
		link.append(image, title);
		return link;
	});
	if (!links.length) {
		const message = document.createElement('span');
		message.className = 'spotlight-empty';
		message.textContent = 'Part of the broader technical foundation.';
		links.push(message);
	}
	spotlightProjects.replaceChildren(...links);
}

function projectLogo(tile, skill) {
	selectSkill(skill);
	if (projectedTile === tile && !projection.hidden) return;
	projectedTile = tile;
	const faceBounds = tile.querySelector('.cube-face--front').getBoundingClientRect();
	const stageBounds = techStage.getBoundingClientRect();
	const x = (faceBounds.left + faceBounds.right) / 2 - stageBounds.left;
	const y = (faceBounds.top + faceBounds.bottom) / 2 - stageBounds.top;
	const projector = document.createElement('span');
	projector.className = 'projection-bay';
	const logo = document.createElement('span');
	logo.className = 'holo-logo';
	logo.append(makeLogo(skill));
	projector.append(logo);
	projection.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
	projection.replaceChildren(projector);
	projection.hidden = false;
}

const clearProjection = () => {
	projection.hidden = true;
	projectedTile = null;
};
techStage.addEventListener('keydown', (event) => {
	if (event.key === 'Escape') clearProjection();
});
document.addEventListener('pointerdown', (event) => {
	if (event.pointerType === 'touch' && !projection.hidden && !event.target.closest('.tech-cube')) clearProjection();
});
spotlight.addEventListener('focusout', (event) => {
	if (event.target.closest('.tech-cube') && !event.relatedTarget?.closest?.('.tech-cube')) clearProjection();
});
window.addEventListener('resize', clearProjection, { passive: true });

skillItems.forEach((skill, index) => {
	const name = skill.textContent.trim();
	const cube = document.createElement('button');
	cube.className = 'tech-cube';
	cube.type = 'button';
	cube.setAttribute('aria-label', 'Preview ' + name);
	cube.setAttribute('aria-pressed', 'false');
	cube.style.setProperty('--cube-index', index);

	const front = document.createElement('span');
	front.className = 'cube-face cube-face--front';
	const label = document.createElement('span');
	label.className = 'cube-label';
	label.textContent = name;
	front.append(makeLogo(skill), label);
	cube.append(front);
	for (const side of ['top', 'bottom', 'left', 'right']) {
		const face = document.createElement('span');
		face.className = 'cube-face cube-face--' + side;
		cube.append(face);
	}

	const show = () => projectLogo(cube, skill);
	cube.addEventListener('pointerenter', (event) => {
		if (event.pointerType === 'touch') return;
		playCyberKeyClick();
		show();
	});
	cube.addEventListener('pointerleave', (event) => {
		if (event.pointerType !== 'touch' && projectedTile === cube && !cube.matches(':focus-visible')) clearProjection();
	});
	cube.addEventListener('focus', () => { if (cube.matches(':focus-visible')) show(); });
	cube.addEventListener('click', () => { playCyberKeyClick('confirm'); show(); });
	tiles.set(skill, cube);
	techWall.append(cube);

	skill.setAttribute('role', 'button');
	skill.setAttribute('tabindex', '0');
	skill.setAttribute('aria-pressed', 'false');
	const preview = () => selectSkill(skill);
	skill.addEventListener('pointerenter', preview);
	skill.addEventListener('focus', preview);
	skill.addEventListener('click', () => { playCyberKeyClick(); preview(); });
	skill.addEventListener('keydown', (event) => {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			playCyberKeyClick();
			preview();
		}
	});
});
const revealItems = document.querySelectorAll('.reveal, .experience-item, .profile-grid > div, .skills-grid > div, footer');
revealItems.forEach((item) => item.classList.add('reveal'));
const progressBar = document.querySelector('.scroll-progress span');
selectSkill(defaultSkill);

if (reduceMotion) {
	revealItems.forEach((item) => item.classList.add('is-visible'));
} else {
	const revealObserver = new IntersectionObserver((entries, observer) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.classList.add('is-visible');
				observer.unobserve(entry.target);
			}
		});
	}, { threshold: 0.12, rootMargin: '0px 0px -40px' });
	revealItems.forEach((item) => revealObserver.observe(item));
}

const projects = document.querySelector('#projects');
const screenshotStage = projects.querySelector('.project-screenshot-stage');
const motionObserver = new IntersectionObserver((entries) => {
	for (const entry of entries) entry.target.classList.toggle('motion-in-view', entry.isIntersecting);
});
document.querySelectorAll('main section, .skills-spotlight, .card, .profile-grid > div, .experience-item').forEach((item) => motionObserver.observe(item));

const wallpaperLoader = new IntersectionObserver((entries) => {
	if (!entries[0].isIntersecting) return;
	projects.classList.add('screenshots-ready');
	screenshotStage.classList.add('is-ready');
	wallpaperLoader.disconnect();
}, { rootMargin: '300px' });
wallpaperLoader.observe(projects);
document.addEventListener('visibilitychange', () => {
	document.documentElement.classList.toggle('is-background', document.hidden);
});

let scrollFrame = 0;
let scrollableHeight = 0;
const updateProgress = () => {
	const progress = scrollableHeight ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight)) : 0;
	progressBar.style.transform = 'scaleX(' + progress + ')';
};
const updateScrollRange = () => {
	scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
	updateProgress();
};
new ResizeObserver(updateScrollRange).observe(document.body);
window.addEventListener('resize', updateScrollRange, { passive: true });
const scheduleScrollUpdate = () => {
	if (scrollFrame) return;
	scrollFrame = requestAnimationFrame(() => {
		scrollFrame = 0;
		updateProgress();
		updateNavbar();
	});
};
let lastScrollY = window.scrollY;
let navbarWasPressed = false;
const mobilePortraitQuery = window.matchMedia('(max-width: 760px) and (orientation: portrait)');
let navbarWasDragged = false;
let dragState = null;
const resetNavbarPosition = () => { ['left', 'top', 'right', 'bottom'].forEach((property) => { navbar.style.removeProperty(property); }); navbar.classList.remove('has-custom-position'); };
const setNavbarState = (collapsed) => { if (collapsed === navbar.classList.contains('is-collapsed')) return; navbar.classList.toggle('is-collapsed', collapsed); navbar.setAttribute('aria-expanded', String(!collapsed)); navbar.setAttribute('aria-label', collapsed ? 'Open portfolio navigation' : 'Portfolio navigation'); if (!collapsed) resetNavbarPosition(); };
const updateNavbar = () => {
	const currentScrollY = window.scrollY;
	if (!mobilePortraitQuery.matches) { setNavbarState(false); navbarWasPressed = false; lastScrollY = currentScrollY; return; }
	const scrollingDown = currentScrollY > lastScrollY + 5;
	const scrollingUp = currentScrollY < lastScrollY - 5;
	if (currentScrollY <= 40 || scrollingUp) {
		setNavbarState(false);
		navbarWasPressed = false;
	} else if (scrollingDown && !navbarWasPressed) {
		setNavbarState(true);
	}
	lastScrollY = currentScrollY;
};
navbar.setAttribute('aria-expanded', 'true');
navbar.setAttribute('aria-label', 'Portfolio navigation');
navbar.tabIndex = 0;
navbar.addEventListener('click', (event) => {
	if (!navbar.classList.contains('is-collapsed') || event.target.closest('.theme-toggle') || navbarWasDragged) { navbarWasDragged = false; return; }
	setNavbarState(false);
	navbarWasPressed = true;
});
navbar.addEventListener('keydown', (event) => { if (navbar.classList.contains('is-collapsed') && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); setNavbarState(false); navbarWasPressed = true; } });
navbar.addEventListener('pointerdown', (event) => {
	if (!navbar.classList.contains('is-collapsed') || event.button !== 0) return;
	const bounds = navbar.getBoundingClientRect();
	dragState = { pointerId: event.pointerId, offsetX: event.clientX - bounds.left, offsetY: event.clientY - bounds.top, startX: event.clientX, startY: event.clientY };
	navbarWasDragged = false;
	navbar.setPointerCapture(event.pointerId);
});
navbar.addEventListener('pointermove', (event) => {
	if (!dragState || dragState.pointerId !== event.pointerId) return;
	if (Math.hypot(event.clientX - dragState.startX, event.clientY - dragState.startY) > 4) navbarWasDragged = true;
	if (!navbarWasDragged) return;
	const maxLeft = window.innerWidth - navbar.offsetWidth - 8;
	const maxTop = window.innerHeight - navbar.offsetHeight - 8;
	const left = Math.max(8, Math.min(maxLeft, event.clientX - dragState.offsetX));
	const top = Math.max(8, Math.min(maxTop, event.clientY - dragState.offsetY));
	navbar.style.left = `${left}px`; navbar.style.top = `${top}px`; navbar.style.right = 'auto'; navbar.style.bottom = 'auto'; navbar.classList.add('is-dragging');
});
const stopNavbarDrag = (event) => { if (!dragState || dragState.pointerId !== event.pointerId) return; navbar.classList.remove('is-dragging'); if (navbarWasDragged) { const bounds = navbar.getBoundingClientRect(); const edgeLeft = bounds.left + bounds.width / 2 < window.innerWidth / 2 ? 8 : window.innerWidth - bounds.width - 8; navbar.classList.add('has-custom-position'); navbar.style.left = `${edgeLeft}px`; navbar.style.right = 'auto'; } dragState = null; };
navbar.addEventListener('pointerup', stopNavbarDrag);
navbar.addEventListener('pointercancel', stopNavbarDrag);
window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
mobilePortraitQuery.addEventListener('change', updateNavbar);
updateProgress();
const navLinks = [...document.querySelectorAll('.menu a')];
const observedSections = navLinks.map((link) => document.querySelector(link.hash)).filter(Boolean);
const sectionObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
	if (entry.isIntersecting) navLinks.forEach((link) => link.classList.toggle('is-active', link.hash === `#${entry.target.id}`));
}), { rootMargin: '-35% 0px -55%', threshold: 0 });
observedSections.forEach((section) => sectionObserver.observe(section));
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reduceMotion) {
	const cursorLight = document.querySelector('.cursor-light');
	let pointerFrame = 0;
	let x = 0;
	let y = 0;
	document.addEventListener('pointermove', (event) => {
		x = event.clientX;
		y = event.clientY;
		if (pointerFrame) return;
		pointerFrame = requestAnimationFrame(() => {
			pointerFrame = 0;
			cursorLight.style.transform = 'translate3d(' + (x - 144) + 'px, ' + (y - 144) + 'px, 0)';
		});
	}, { passive: true });
}
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reduceMotion) {
	for (const card of projectCards) {
		let bounds;
		let frame = 0;
		let x = 0;
		let y = 0;
		card.addEventListener('pointerenter', () => {
			bounds = card.getBoundingClientRect();
			playCyberKeyClick('activate');
		}, { passive: true });
		card.addEventListener('pointermove', (event) => {
			x = (event.clientX - bounds.left) / bounds.width;
			y = (event.clientY - bounds.top) / bounds.height;
			if (frame) return;
			frame = requestAnimationFrame(() => {
				frame = 0;
				card.style.setProperty('--pointer-x', x * 100 + '%');
				card.style.setProperty('--pointer-y', y * 100 + '%');
				card.style.setProperty('--tilt-x', (0.5 - y) * 2 + 'deg');
				card.style.setProperty('--tilt-y', (x - 0.5) * 2 + 'deg');
			});
		}, { passive: true });
		card.addEventListener('pointerleave', () => {
			cancelAnimationFrame(frame);
			frame = 0;
			card.style.removeProperty('--tilt-x');
			card.style.removeProperty('--tilt-y');
		});
	}
}
const projectModal = document.createElement('div');
projectModal.className = 'project-modal';
projectModal.setAttribute('aria-hidden', 'true');
projectModal.innerHTML = '<div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="window-bar"><div class="window-brand"><span class="window-brand-mark">WAB</span><span class="window-title">PROJECT://DETAILS</span></div><div class="window-controls"><span class="window-control window-control--minimize" aria-hidden="true">−</span><span class="window-control window-control--maximize" aria-hidden="true">□</span><button class="modal-close" type="button" aria-label="Close project details">×</button></div></div><div class="window-address-bar"><div class="window-nav"><span>←</span><span>→</span><span>↻</span></div><div class="window-address"><span>WAB://</span> selected-project / details</div><div class="window-status"><i></i> SECURE</div></div><div class="modal-workspace"><div class="modal-copy"><p class="modal-kicker"></p><h2 id="modal-title"></h2><p class="modal-description"></p><div class="modal-tech"></div><div class="modal-details"></div><p class="modal-hint">Press Escape or close to return</p></div><div class="modal-visual"><img class="modal-image" alt=""></div></div><div class="window-status-bar"><span>PREVIEW_NODE://ACTIVE</span><span>WAB OS / MODAL</span></div></div>';
document.body.append(projectModal);
const modalTitle = projectModal.querySelector('#modal-title');
const modalKicker = projectModal.querySelector('.modal-kicker');
const modalDescription = projectModal.querySelector('.modal-description');
const modalTech = projectModal.querySelector('.modal-tech');
const modalDetails = projectModal.querySelector('.modal-details');
const modalVisual = projectModal.querySelector('.modal-visual');
const modalImage = projectModal.querySelector('.modal-image');
modalImage.decoding = 'async';
const projectDetails = {
	Avelon: { role: 'Project Manager / Frontend', summary: 'A full-stack crypto lending platform that combines AI risk assessment with transparent Ethereum lending rules.', highlights: ['LSTM/GRU models support borrower eligibility and ETH volatility scoring.', 'Smart contracts manage deposits, repayment, collateral, and automatic liquidation.', 'The product targets a 150% minimum collateral ratio with real-time loan monitoring.'] },
	'PHINMA Education Wide Evaluation System': { role: 'Frontend Developer', summary: 'A multi-campus academic operations system connecting student feedback, supervisor ratings, HR management, and COPUS analytics.', highlights: ['Role-based workflows support IT, HR, Deans, Program Heads, and Active Learning Coordinators.', 'Student Feedback Form, Supervisor Rating, and COPUS Analytics support evaluation and classroom observation.', 'React/Vite frontend and Django/PostgreSQL/Redis services support local and production deployment.'] },
	AnchorWatch: { role: 'Frontend / Backend Developer', summary: 'An AI-enhanced financial intelligence platform that studies stablecoin flows alongside global macroeconomic indicators.', highlights: ['Real-time visualizations connect stablecoin activity with GDP, inflation, and interest rates.', 'React/TypeScript powers the administrative web application while Flutter supports Android and iOS users.', 'The platform helps users identify abnormal trends across blockchain assets and economic health.'] },
	BrightSteps: { role: 'Frontend Developer', summary: 'A blockchain-integrated lending application designed to make cross-border borrowing and repayment more accessible.', highlights: ['The lending flow covers borrower access, loan processing, repayment, and administrative monitoring.', 'Ethereum wallet connectivity supports blockchain-verified transactions and smart-contract interactions.', 'The project was recognized for web development, app development, and UI/UX design.'] },
	ReviewKita: { role: 'UI/UX Designer / Frontend Developer', summary: 'An AI learning and review website that turns uploaded study materials into personalized learning aids.', highlights: ['Students can upload notes, highlight key sections, and generate summaries.', 'AI-generated quizzes and flashcards support faster review and stronger retention.', 'Progress tracking, reminders, badges, streaks, leaderboards, and rewards add a gamified study loop.'] },
	PuTask: { role: 'Backend Developer', summary: 'A task management and analytics application built to improve planning, deadline awareness, and time management.', highlights: ['Users can create tasks, assign categories, manage deadlines, and track overdue work.', 'Calendar views and detailed analytics turn task history into actionable productivity insights.', 'The proposal is designed for both individual users and teams.'] },
	Lurk: { role: 'Game Developer', summary: 'A single-player horror scavenging roguelite set in lunar facilities, built in Unity for PC.', highlights: ['Oxygen tanks are both the survival timer and the central quota objective.', 'Runs escalate from quiet scouting to expanding maps, rising quotas, and multiplying specimens.', 'Enemy behavior and environmental hints reveal threats through sound, whispers, and priority attacks.'] }
};
const renderModalDetails = (title) => { const details = projectDetails[title]; modalDetails.innerHTML = `<p class="modal-role">${details.role}</p><p class="modal-details-label">Project highlights</p><ul>${details.highlights.map((highlight) => `<li>${highlight}</li>`).join('')}</ul>`; };
let lastFocusedElement;
const closeProjectModal = () => { if (!projectModal.classList.contains('is-open')) return; playCyberKeyClick('close'); projectModal.classList.remove('is-open'); projectModal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('modal-open'); lastFocusedElement?.focus(); };
const openProjectModal = (card, index) => {
	playCyberKeyClick('confirm');
	const title = card.querySelector('h2').textContent.trim();
	const category = card.querySelector('.card-top span:last-child').textContent.trim();
	modalTitle.textContent = title;
	modalKicker.textContent = `${projectYears[index]} / ${category}`;
	modalDescription.textContent = card.querySelector('p').textContent.trim();
	modalTech.innerHTML = [...card.querySelectorAll('.card-tags span')].map((tag) => `<span>${tag.textContent}</span>`).join('');
	renderModalDetails(title);
	modalVisual.className = `modal-visual visual-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
	modalImage.src = projectImages[title] || '';
	modalImage.alt = `${title} project screenshot`;
	modalImage.hidden = !projectImages[title];
	lastFocusedElement = document.activeElement;
	projectModal.classList.add('is-open');
	projectModal.setAttribute('aria-hidden', 'false');
	document.body.classList.add('modal-open');
	projectModal.querySelector('.modal-close').focus();
};
projectCards.forEach((card, index) => {
	card.setAttribute('role', 'button'); card.setAttribute('tabindex', '0'); card.setAttribute('aria-label', `Open ${card.querySelector('h2').textContent.trim()} project details`);
	card.addEventListener('click', (event) => { if (!event.target.closest('a')) openProjectModal(card, index); });
	card.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openProjectModal(card, index); } });
});
const modalCloseButton = projectModal.querySelector('.modal-close');
const modalMinimizeButton = projectModal.querySelector('.window-control--minimize');
const modalMaximizeButton = projectModal.querySelector('.window-control--maximize');
const modalPanel = projectModal.querySelector('.modal-panel');
const restoreProjectButton = document.createElement('button');
restoreProjectButton.className = 'modal-restore';
restoreProjectButton.type = 'button';
restoreProjectButton.setAttribute('aria-label', 'Restore minimized project details');
restoreProjectButton.innerHTML = '<span aria-hidden="true">▱</span><span class="modal-restore-label">Project details</span>';
document.body.append(restoreProjectButton);
let projectModalMinimized = false;
const minimizeProjectModal = () => {
	if (!projectModal.classList.contains('is-open')) return;
	projectModalMinimized = true;
	projectModal.classList.add('is-minimized');
	projectModal.setAttribute('aria-hidden', 'true');
	document.body.classList.remove('modal-open');
	restoreProjectButton.hidden = false;
	restoreProjectButton.focus();
};
const restoreProjectModal = () => {
	if (!projectModalMinimized) return;
	projectModalMinimized = false;
	projectModal.classList.remove('is-minimized');
	projectModal.setAttribute('aria-hidden', 'false');
	document.body.classList.add('modal-open');
	modalMinimizeButton.focus();
};
modalMinimizeButton.addEventListener('click', minimizeProjectModal);
restoreProjectButton.addEventListener('click', restoreProjectModal);
modalMaximizeButton.setAttribute('aria-label', 'Maximize project details');
modalMaximizeButton.addEventListener('click', () => {
	const maximized = modalPanel.classList.toggle('is-maximized');
	modalMaximizeButton.setAttribute('aria-label', maximized ? 'Restore project details size' : 'Maximize project details');
	modalMaximizeButton.setAttribute('aria-pressed', String(maximized));
	modalMaximizeButton.innerHTML = maximized ? '<span aria-hidden="true">▢</span>' : '<span aria-hidden="true">□</span>';
	playCyberKeyClick('activate');
});
modalCloseButton.addEventListener('click', closeProjectModal);
modalCloseButton.addEventListener('pointerup', (event) => { if (event.pointerType === 'touch') { event.preventDefault(); closeProjectModal(); } });
projectModal.addEventListener('click', (event) => { if (event.target === projectModal) closeProjectModal(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeProjectModal(); });
const certificateModal = document.createElement('div');
certificateModal.className = 'project-modal certificate-modal';
certificateModal.setAttribute('aria-hidden', 'true');
certificateModal.innerHTML = '<div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="certificate-modal-title"><div class="window-bar"><div class="window-brand"><span class="window-brand-mark">WAB</span><span class="window-title">CERTIFICATE://VIEWER</span></div><div class="window-controls"><span class="window-control window-control--minimize" aria-hidden="true">−</span><span class="window-control window-control--maximize" aria-hidden="true">□</span><button class="modal-close" type="button" aria-label="Close certificate preview">×</button></div></div><div class="window-address-bar"><div class="window-nav"><span>←</span><span>→</span><span>↻</span></div><div class="window-address"><span>WAB://</span> certificates / preview.pdf</div><div class="window-status"><i></i> DOCUMENT</div></div><div class="modal-workspace certificate-workspace"><div class="modal-copy"><p class="modal-kicker">CERTIFICATE / PDF VIEW</p><h2 id="certificate-modal-title"></h2><p class="modal-description">Certificate of completion and participation.</p><p class="modal-hint">Press Escape or close to return</p></div><div class="modal-visual"><iframe class="certificate-pdf" title="Certificate PDF preview"></iframe></div></div><div class="window-status-bar"><span>FILE://READ_ONLY</span><span>WAB OS / CERTIFICATE</span></div></div>';
document.body.append(certificateModal);
const certificateTitle = certificateModal.querySelector('#certificate-modal-title');
const certificatePdf = certificateModal.querySelector('.certificate-pdf');
let lastCertificateFocus;
const closeCertificateModal = () => { playCyberKeyClick('close'); certificateModal.classList.remove('is-open'); certificateModal.setAttribute('aria-hidden', 'true'); certificatePdf.removeAttribute('src'); document.body.classList.remove('modal-open'); lastCertificateFocus?.focus(); };
const openCertificateModal = (card) => { playCyberKeyClick('confirm'); certificateTitle.textContent = card.querySelector('strong').textContent.trim(); certificatePdf.src = `images/certificates/${encodeURIComponent(card.dataset.certificate)}`; lastCertificateFocus = document.activeElement; certificateModal.classList.add('is-open'); certificateModal.setAttribute('aria-hidden', 'false'); document.body.classList.add('modal-open'); certificateModal.querySelector('.modal-close').focus(); };
document.querySelectorAll('.certification-card').forEach((card) => card.addEventListener('click', () => openCertificateModal(card)));
certificateModal.querySelector('.modal-close').addEventListener('click', closeCertificateModal);
certificateModal.addEventListener('click', (event) => { if (event.target === certificateModal) closeCertificateModal(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && certificateModal.classList.contains('is-open')) closeCertificateModal(); });
