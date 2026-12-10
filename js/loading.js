/* Page loader + scroll reveal, shared by every page. */
(function () {
	'use strict';

	var root = document.documentElement;
	var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	/* ---------- Reveal ---------- */

	// Listed finest-first: an entry is skipped when it overlaps one already picked,
	// so each block reveals once instead of fading inside another fade.
	var UNITS = [
		// Home
		'.hero', '.bento', '.section-title', '.work-card', '.more-head', '.more-grid', '.cta',
		// About
		'.about-hero', '.drives', '.outside', '.connect',
		// Case studies — the body sections, then the intro block
		'article > section',
		'main > section'
	];

	var revealTargets = [];

	function collectTargets() {
		UNITS.forEach(function (selector) {
			Array.prototype.forEach.call(document.querySelectorAll(selector), function (el) {
				var overlaps = revealTargets.some(function (picked) {
					return picked === el || picked.contains(el) || el.contains(picked);
				});
				if (!overlaps) revealTargets.push(el);
			});
		});

		revealTargets.sort(function (a, b) {
			var pos = a.compareDocumentPosition(b);
			if (pos & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
			if (pos & Node.DOCUMENT_POSITION_PRECEDING) return 1;
			return 0;
		});
	}

	function armReveal() {
		if (reduce || !('IntersectionObserver' in window)) return;
		collectTargets();
		revealTargets.forEach(function (el) { el.classList.add('reveal'); });
	}

	function startReveal() {
		if (!revealTargets.length) return;

		var observer = new IntersectionObserver(function (entries, obs) {
			entries.forEach(function (entry) {
				if (!entry.isIntersecting) return;
				entry.target.classList.add('is-visible');
				obs.unobserve(entry.target);
			});
		}, { rootMargin: '0px 0px -8% 0px', threshold: 0 });

		// Whatever is already on screen comes in on a short stagger; the rest waits
		// for the observer.
		var shown = 0;
		revealTargets.forEach(function (el) {
			var box = el.getBoundingClientRect();
			var onScreen = box.top < window.innerHeight && box.bottom > 0;

			if (onScreen && shown < 6) {
				el.style.transitionDelay = (shown * 90) + 'ms';
				shown += 1;
				requestAnimationFrame(function () {
					el.classList.add('is-visible');
					window.setTimeout(function () { el.style.transitionDelay = ''; }, 900);
				});
			} else {
				observer.observe(el);
			}
		});
	}

	/* ---------- Preloader ---------- */

	var preloader = document.getElementById('preloader');

	function markSeen() {
		try {
			sessionStorage.setItem('lt-intro', '1');
		} catch (e) {}
	}

	function finish() {
		if (!root.classList.contains('is-loading')) return;
		root.classList.remove('is-loading');
		stopMark();
		markSeen();
		startReveal();
		window.setTimeout(function () {
			if (preloader && preloader.parentNode) preloader.parentNode.removeChild(preloader);
		}, 600);
	}

	armReveal();

	// The head script only adds .is-loading on the first page of a visit; every
	// page after that skips straight to the content.
	if (!preloader || !root.classList.contains('is-loading')) {
		markSeen();
		root.classList.remove('is-loading');
		if (preloader && preloader.parentNode) preloader.parentNode.removeChild(preloader);
		startReveal();
		return;
	}

	if (reduce) {
		// No theatre for anyone who asked for less motion — just get out of the way.
		finish();
		return;
	}

	/* ---------- Mark: morphing card + typed caption ---------- */

	// Each step: aspect label, card size, then the gradient centre → middle → edge.
	var STEPS = [
		{ r: '1:1', w: 96, h: 96, c: ['#ffc49a', '#b49cf5', '#6a5ee0'] },
		{ r: '9:16', w: 90, h: 160, c: ['#ffd3ec', '#9fa6f2', '#3d7fdc'] },
		{ r: '5:4', w: 150, h: 120, c: ['#e8c8ee', '#c9a6d6', '#a27b9a'] },
		{ r: '16:9', w: 176, h: 100, c: ['#a9aef2', '#c49ac0', '#d27466'] },
		{ r: '4:5', w: 176, h: 220, c: ['#9fb2f6', '#a8c2d8', '#7fc35c'] },
		{ r: '4:5', w: 176, h: 220, c: ['#c6e8d0', '#c9b4bc', '#c27c96'] },
		{ r: '1:1', w: 116, h: 116, c: ['#dff0a2', '#ee9ee2', '#5a1414'] },
		{ r: '1:1', w: 90, h: 90, c: ['#ffc49a', '#a98cf2', '#1c1f3a'] }
	];
	var GLYPHS = ['\\', ']', '#', '>', '<', '+', '['];
	var STEP_MS = 1000;
	var TYPE_MS = 90;

	var timers = [];
	function later(fn, ms) { timers.push(window.setTimeout(fn, ms)); }
	function stopMark() { (timers || []).forEach(window.clearTimeout); timers = []; }

	function runMark() {
		if (!preloader) return;
		var ratio = preloader.querySelector('.preloader__ratio');
		var glyph = preloader.querySelector('.preloader__glyph');
		var text = preloader.querySelector('.preloader__text');
		var phrase = (text && text.getAttribute('data-text')) || '';
		var i = 0;

		function apply(step) {
			preloader.style.setProperty('--ld-w', step.w + 'px');
			preloader.style.setProperty('--ld-h', step.h + 'px');
			preloader.style.setProperty('--ld-c1', step.c[0]);
			preloader.style.setProperty('--ld-c2', step.c[1]);
			preloader.style.setProperty('--ld-c3', step.c[2]);
			if (ratio) ratio.textContent = step.r;
		}

		function tick() {
			apply(STEPS[i % STEPS.length]);
			if (glyph) glyph.textContent = GLYPHS[i % GLYPHS.length];
			i += 1;
			later(tick, STEP_MS);
		}

		function type(n) {
			if (!text) return;
			text.textContent = phrase.slice(0, n);
			if (n < phrase.length) later(function () { type(n + 1); }, TYPE_MS);
			else later(function () { text.classList.remove('is-typing'); }, 400);
		}

		if (text) {
			text.classList.add('is-typing');
			type(0);
		}
		tick();
	}

	var started = Date.now();
	// Long enough to type the caption and see a few shapes, never longer than MAX_WAIT.
	var MIN_VISIBLE = 5000;
	var MAX_WAIT = 8000;
	var done = false;

	function complete() {
		if (done) return;
		done = true;
		var waited = Date.now() - started;
		window.setTimeout(finish, Math.max(0, MIN_VISIBLE - waited));
	}

	runMark();

	if (document.readyState === 'complete') complete();
	else window.addEventListener('load', complete);

	// Never trap the page behind the loader.
	window.setTimeout(complete, MAX_WAIT);
})();
