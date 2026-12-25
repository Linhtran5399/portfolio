/* Layout B test page: card rows, project sheet, dock, house plan and the small surprises. */
(function () {
	'use strict';

	var root = document.documentElement;
	var $ = function (s, el) { return (el || document).querySelector(s); };
	var $$ = function (s, el) { return Array.from((el || document).querySelectorAll(s)); };
	var still = matchMedia('(prefers-reduced-motion: reduce)');
	var EASE = 'cubic-bezier(.16, 1, .3, 1)';
	var A = 'assets/layout-b/';
	var clamp = function (n, a, b) { return Math.max(a, Math.min(b, n)); };
	root.classList.toggle('is-still', still.matches);

	/* ---------- Content ---------- */

	var WORKS = [
		{ bg: '#ffd43b', ink: '#212529', meta: 'Be Group · Insurance · Shipped 2025', title: 'Personal Accident Insurance for Be drivers',
			sum: 'Turned an annual insurance product into a 25,000 VND/week habit for Be’s gig drivers, with a trust system that holds across payment failures and claim anxiety.',
			nums: [['105K users', 'Product launch'], ['5.11%', 'Conversion rate'], ['98.22%', 'Recurring rate']],
			art: [{ img: 'pa-1', alt: 'Accident Insurance landing screen', cap: 'Landing page' }, { img: 'pa-2', alt: 'Benefits illustration, week by week', cap: 'Weekly benefits' }],
			links: [['Read case study', 'case-studies/pa-insurance.html']] },
		{ bg: '#0b3f8f', ink: '#ffffff', meta: 'Be Group · Fintech · Shipped 2026', title: 'Cash Loan Landing Page Revamp',
			sum: 'Traffic was booming, but almost no one finished applying. Clearer numbers, not prettier ones, turned curious clicks into real loan applications.',
			nums: [['+10 pp', 'First-step CTR (48% → 58%)'], ['+394.6%', 'Disbursed applications, Q2 2026'], ['59.75 Billion VND', 'Disbursement volume']],
			art: [{ img: 'cash-1', alt: 'Cash loan landing page leading with 5,000đ a day', cap: 'Landing page' }, { img: 'cash-2', alt: 'Loan calculator sheet', cap: 'Loan illustration' }],
			links: [['Read case study', 'case-studies/cash-loan.html']] },
		{ bg: '#0f141c', ink: '#ffffff', meta: 'Nami Foundation · Crypto · Shipped 2023', title: 'Nami Futures: Making room for new trading features',
			sum: 'I led the redesign of the Futures screens, so traders could still see how a position is doing, and where it closes, as seven new features arrived.',
			nums: [['+20%', 'Adoption, Jan to May 2023'], ['7 features', 'Planned for the screens'], ['4 surfaces', 'Redesigned']],
			art: [{ clip: 'nami-density', cap: 'Compact or full cards' }, { clip: 'nami-partial', cap: 'Close part of a position' }, { clip: 'nami-history', cap: 'Order list to details' }],
			more: [{ clip: 'nami-add', cap: 'Add volume' }, { clip: 'nami-bulk', cap: 'Close in bulk' }, { clip: 'nami-funding', cap: 'Funding rate, explained' }],
			note: 'The full case study is being built. For now, the clips above show how it works.' },
		{ bg: '#ffe3cc', ink: '#212529', meta: 'Nami Foundation · DeFi · Shipped 2023', title: 'Nami Insurance: Help traders mitigate market risk',
			sum: 'Monthly contracts fell 76% in one month. It was a distribution problem, so I led research and design to embed Insurance in the Nami Exchange app, where traders already were.',
			art: [{ img: 'insurance-1', alt: 'Buying cover with an AI strategy', cap: 'AI strategy' }, { img: 'insurance-2', alt: 'Buying cover manually, with a price chart', cap: 'Manual' }],
			links: [['Read case study', 'case-studies/nami-insurance.html']] },
		{ bg: '#0b2b20', ink: '#ffffff', meta: 'Nami Foundation · Design System · 2023', title: 'Nami Exchange: A step-by-step revamp of a design system',
			sum: 'Every new feature came with a hidden tax: designers rebuilding components, engineers re-coding what already existed. I built the system that removed that rework.',
			nums: [['30', 'Components'], ['658', 'Variants'], ['3 months', 'To ship']],
			art: [{ src: 'assets/nami-insurance/design-system.jpg', wide: 1, alt: 'Overview of the Nami design system' }],
			links: [['Read on Notion ↗', 'https://daryatran.notion.site/Nami-Exchange-A-Step-by-Step-Revamp-of-a-Design-System-354ecabc4dff491995be0945a70ac5bf']] },
		{ bg: '#4a44b5', ink: '#ffffff', meta: 'Tada Edtech · 2021 - 2022', title: 'School Admin Application',
			sum: 'Tada’s platform was losing deals to simpler competitors, so I led a full redesign of its navigation, attendance tracking and reporting.',
			nums: [['10+ schools', 'Across Southern Vietnam'], ['~11,000', 'Users reached']],
			art: [{ img: 'school-admin', wide: 1, alt: 'School Admin dashboard' }],
			links: [['Read on Notion ↗', 'https://daryatran.notion.site/Tada-school-admin-application-Redesign-for-better-student-attendance-tracking-6ca33c4072e3476c909ce758b42e1658']] }
	];

	var QUESTS = [
		{ bg: '#cfe5d8', ink: '#16302a', meta: 'Nov 2026 · Personal · HTML · Vercel', title: 'Mỗi ngày một chút: Chinese to HSK 3',
			sum: 'A small daily habit app for my own Chinese study: today’s lesson, writing practice, grammar and vocabulary in one place, with Vietnamese explanations.',
			art: [{ img: 'side-zh', alt: 'The Chinese study app on a phone' }], links: [['Open app ↗', 'https://chineselearning-kohl.vercel.app']] },
		{ bg: '#dfeffc', ink: '#212529', meta: 'Dec 2026 · Testing repo · Python · Claude skill', title: 'Research OS skill',
			sum: 'A Claude skill that packages how I run user research: framing the question, planning sessions, and turning raw notes into decisions. Private repo; ask me for a walkthrough.',
			art: [{ word: 'R/OS' }] },
		{ bg: '#0b4a9e', ink: '#ffffff', meta: '2021 · Personal · HTML · JavaScript', title: 'G-Ta',
			sum: 'An early static web page from when I started coding my own designs, built with plain HTML and JavaScript.',
			art: [{ img: 'side-gta', wide: 1, alt: 'G-Ta landing page' }], links: [['View repo ↗', 'https://github.com/linhtran5399/G-Ta']] },
		{ bg: '#ebd3fa', ink: '#212529', meta: '2026 · Testing repo · HTML · CSS · GitHub Pages', title: 'This portfolio, design-to-code',
			sum: 'The site you’re on. I use it to test a Figma-to-code workflow with AI: design tokens, accessibility scans, and screenshot checks against the design file.',
			art: [{ img: 'side-portfolio', wide: 1, alt: 'Linh’s portfolio homepage' }], links: [['View repo ↗', 'https://github.com/linhtran5399/portfolio']] }
	];

	var PHOTOS = [
		['flowers', 'Linh holding a bouquet of flowers', 'Buying lots of flowers', 'Flower markets', 'I could spend hours picking stems and arranging them just right. Slowly (and seriously) planning to open my own flower shop in Đà Lạt someday.'],
		['dalat', 'Linh in Đà Lạt', 'Hanging around in Đà Lạt', 'My reset button', 'Cool mountain air, slow mornings, and just enough quiet to hear my own thoughts again. Đà Lạt is where I come to recharge.'],
		['girls', 'Linh and her friends in áo dài', 'Matcha in áo dài with my girls', 'Girls’ day out', 'Matcha, áo dài, and the friends who’ve seen every version of me. These afternoons are how I slow down and reconnect.'],
		['hotpot', 'Linh at a hotpot table', 'Hotpot and my next big idea', 'Hotpot brainstorms', 'Some of my best ideas start over a bubbling pot of broth with people I trust. This one might actually become a flower shop.'],
		['coaching', 'Linh coaching the Be team through user research', 'Coaching research with Be team', 'Research coaching', 'Helping teammates run their first user interviews: nervous hands, honest insights, and the moment it finally clicks.']
	];

	/* The case studies are only served beside this page on the real site. */
	var LIVE = 'https://linhtran5399.github.io/portfolio/';
	var local = /(^|\.)github\.io$|^localhost$|^127\./.test(location.hostname);
	function url(href) { return local || /^\w+:/.test(href) ? href : LIVE + href; }

	/* ---------- Media ---------- */

	var watch = new IntersectionObserver(function (entries) {
		entries.forEach(function (e) {
			var v = e.target;
			if (!e.isIntersecting) { v.pause(); return; }
			if (!v.src) v.src = v.dataset.src;
			if (!still.matches) v.play().catch(function () {});
		});
	}, { threshold: 0.2 });

	function shot(a) {
		if (a.word) return '<span class="word" aria-hidden="true">' + a.word + '</span>';
		if (a.clip) return '<video class="shot is-clip" muted loop playsinline preload="none" width="400" height="866" poster="' + A + a.clip + '.webp" data-src="' + A + a.clip + '.mp4" aria-label="Clip: ' + a.cap + '"></video>';
		return '<img class="shot is-wait' + (a.wide ? ' is-wide' : '') + '" src="' + (a.src || A + a.img + '.webp') + '" alt="' + a.alt + '" draggable="false" decoding="async">';
	}

	function wake(el) {
		$$('video', el).forEach(function (v) { v.muted = true; watch.observe(v); });
		$$('img.is-wait', el).forEach(function (i) {
			var done = function () { i.classList.remove('is-wait'); };
			if (i.complete) done(); else { i.onload = done; i.onerror = done; }
		});
	}

	function nums(p) {
		return p.nums ? '<div class="nums">' + p.nums.map(function (n) { return '<div><b>' + n[0] + '</b><span>' + n[1] + '</span></div>'; }).join('') + '</div>' : '';
	}

	/* ---------- Progress bars shared by the rows and the photo fan ---------- */

	function makeBars(box, labels, pick) {
		box.innerHTML = labels.map(function (l, i) {
			return '<button type="button" aria-label="Show ' + l + ', ' + (i + 1) + ' of ' + labels.length + '" aria-current="' + !i + '"><span></span></button>';
		}).join('');
		var buttons = $$('button', box);
		buttons.forEach(function (b, i) { b.onclick = function () { pick(i); }; });
		var clock = null;
		return {
			set: function (i) {
				if (clock) { clock.onfinish = null; clock.cancel(); clock = null; }
				buttons.forEach(function (b, k) { b.setAttribute('aria-current', String(k === i)); });
			},
			run: function (i, ms, next) {
				if (still.matches) return;
				if (clock) { if (clock.playState === 'paused') clock.play(); return; }
				clock = buttons[i].firstChild.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: ms, fill: 'forwards' });
				clock.onfinish = next;
			},
			pause: function () { if (clock && clock.playState === 'running') clock.pause(); }
		};
	}

	/* ---------- Card rows: loop, drag with momentum, tilt, autoplay ---------- */

	function cardRow(section, items) {
		var view = $('.row__view', section);
		view.innerHTML = items.map(function (p, i) {
			return '<div class="slide" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + ' of ' + items.length + '"><div class="plane">' +
				'<article class="card" style="--bg:' + p.bg + ';--ink:' + p.ink + '">' +
				'<div class="card__top"><div><p class="card__meta">' + p.meta + '</p><h3 class="card__title serif">' + p.title + '</h3></div>' +
				'<button class="card__open" type="button" aria-haspopup="dialog" aria-label="View ' + p.title + '">View project</button></div>' +
				'<div class="card__art">' + p.art.map(shot).join('') + '</div>' +
				'<div><p class="card__sum">' + p.sum + '</p>' + nums(p) + '</div></article></div></div>';
		}).join('');
		wake(view);

		var slides = $$('.slide', view);
		var n = slides.length, first = 0, cur = 0;
		var inView = false, hover = false, touching = false, drag = null, raf = 0, rest, rotating = false;
		var wrap = function (i) { return ((i % n) + n) % n; };
		var pos = function (i) { return slides[i].offsetLeft - slides[first].offsetLeft; };

		// Re-order off-screen cards so there is always one waiting on either side.
		function putAt(slot) {
			var f = wrap(cur - slot);
			if (f === first) return;
			var before = pos(cur), left = view.scrollLeft;
			view.classList.add('is-move');
			first = f;
			slides.forEach(function (s, i) { s.style.order = wrap(i - f); });
			var shift = pos(cur) - before;
			rotating = true;
			view.scrollTo({ left: left + shift, behavior: 'instant' });
			lastX = view.scrollLeft;
			if (drag) drag.left += shift;
			requestAnimationFrame(function () { requestAnimationFrame(function () { rotating = false; if (!raf) view.classList.remove('is-move'); }); });
		}

		var bars = makeBars($('.bars', section), items.map(function (p) { return p.title; }), function (i) { go(i); });

		function go(i) {
			i = wrap(i);
			var d = wrap(i - cur);
			if (d > n / 2) d -= n;
			var slot = wrap(cur - first);
			if (slot + d < 0 || slot + d > n - 2) putAt(d < 0 ? -d : Math.min(1, n - 2 - d));
			glide(pos(i), still.matches ? 0 : 620);
		}

		function glide(to, ms) {
			cancelAnimationFrame(raf);
			view.classList.add('is-move');
			var from = view.scrollLeft, t0 = performance.now();
			(function step(now) {
				var t = ms ? clamp((now - t0) / ms, 0, 1) : 1;
				view.scrollLeft = from + (to - from) * (1 - Math.pow(1 - t, 3));
				if (t < 1) { raf = requestAnimationFrame(step); return; }
				raf = 0;
				view.classList.remove('is-move');
				settled();
			})(t0);
		}

		function nearest(left) {
			var best = 0;
			slides.forEach(function (s, i) { if (Math.abs(pos(i) - left) < Math.abs(pos(best) - left)) best = i; });
			return best;
		}

		function settled() {
			if (drag || touching || raf) return;
			var slot = wrap(cur - first);
			if (Math.abs(view.scrollLeft - pos(cur)) < 3 && (cur !== 0 || first !== 0) && (slot === 0 || slot >= n - 2)) putAt(1);
			tick();
		}

		function tick() {
			if (!inView || hover || touching || drag || raf || document.hidden || $('dialog[open]') || root.classList.contains('intro') || section.matches(':has(:focus-visible)')) return bars.pause();
			bars.run(cur, 6500, function () { go(cur + 1); });
		}

		var lastX = 0, lastT = 0, flat;
		view.addEventListener('scroll', function () {
			var left = view.scrollLeft, now = performance.now();
			var near = nearest(left);
			if (near !== cur) { cur = near; bars.set(cur); }
			if (!rotating && !still.matches) {
				var tilt = clamp((lastX - left) / clamp(now - lastT, 8, 34) * 3.2, -9, 9);
				slides.forEach(function (s) {
					var edge = Math.abs((s.offsetLeft + s.offsetWidth / 2 - left - view.offsetLeft) / view.clientWidth - 0.5);
					if (edge <= 1) s.style.setProperty('--tilt', (tilt * (0.55 + edge)).toFixed(2) + 'deg');
				});
				clearTimeout(flat);
				flat = setTimeout(function () { slides.forEach(function (s) { s.style.removeProperty('--tilt'); }); }, 65);
			}
			lastX = left; lastT = now;
			clearTimeout(rest);
			rest = setTimeout(settled, 140);
		}, { passive: true });

		new IntersectionObserver(function (e) { inView = e[e.length - 1].intersectionRatio >= 0.35; tick(); }, { threshold: [0, 0.35] }).observe(view);
		section.addEventListener('pointermove', function (e) {
			if (e.pointerType !== 'mouse') return;
			var card = drag ? null : e.target.closest('.card');
			$$('.is-hover', view).forEach(function (c) { if (c !== card) c.classList.remove('is-hover'); });
			if (card) card.classList.add('is-hover');
			hover = !!(card || e.target.closest('.bars'));
			tick();
		}, { passive: true });
		section.addEventListener('pointerleave', function () {
			hover = false;
			$$('.is-hover', view).forEach(function (c) { c.classList.remove('is-hover'); });
			tick();
		});
		section.addEventListener('focusin', function (e) {
			var s = e.target.closest('.slide');
			if (s && e.target.matches(':focus-visible') && slides.indexOf(s) !== cur) go(slides.indexOf(s));
			tick();
		});
		section.addEventListener('focusout', function () { requestAnimationFrame(tick); });
		document.addEventListener('visibilitychange', tick);
		document.addEventListener('lt:resume', tick);
		view.addEventListener('touchstart', function () { cancelAnimationFrame(raf); raf = 0; view.classList.remove('is-move'); touching = true; tick(); }, { passive: true });
		['touchend', 'touchcancel'].forEach(function (t) { view.addEventListener(t, function () { touching = false; clearTimeout(rest); rest = setTimeout(settled, 140); }); });
		view.addEventListener('keydown', function (e) {
			if (e.target !== view) return;
			var to = { ArrowLeft: cur - 1, ArrowRight: cur + 1, Home: 0, End: n - 1 }[e.key];
			if (to === undefined) return;
			e.preventDefault();
			go(to);
		});

		// Mice get grab-to-scroll; touch and trackpads keep the native scroller.
		var swallow = false;
		view.addEventListener('pointerdown', function (e) {
			swallow = false;
			if (e.pointerType !== 'mouse' || e.button) return;
			drag = { id: e.pointerId, x0: e.clientX, x: e.clientX, left: view.scrollLeft, v: 0, t: e.timeStamp, on: false };
			tick();
		});
		view.addEventListener('dragstart', function (e) { e.preventDefault(); });
		window.addEventListener('pointermove', function (e) {
			if (!drag || e.pointerId !== drag.id) return;
			if (!drag.on) {
				if (Math.abs(e.clientX - drag.x0) < 6) return;
				cancelAnimationFrame(raf); raf = 0;
				drag.on = true;
				drag.x0 = e.clientX;
				drag.left = view.scrollLeft;
				view.classList.add('is-drag');
			}
			var dt = Math.max(1, e.timeStamp - drag.t);
			drag.v += (clamp((drag.x - e.clientX) / dt, -3, 3) - drag.v) * (1 - Math.exp(-dt / 32));
			drag.x = e.clientX; drag.t = e.timeStamp;
			view.scrollLeft = drag.left + drag.x0 - e.clientX;
		});
		function drop(e) {
			if (!drag) return;
			var d = drag;
			drag = null;
			if (d.on) {
				swallow = true;
				var throwBy = e.type === 'pointerup' && e.timeStamp - d.t < 90 && !still.matches ? d.v * 160 : 0;
				var to = nearest(view.scrollLeft + throwBy);
				view.classList.add('is-move');
				view.classList.remove('is-drag');
				glide(pos(to), still.matches ? 0 : 360);
			} else tick();
		}
		window.addEventListener('pointerup', drop);
		window.addEventListener('pointercancel', drop);
		window.addEventListener('blur', drop);
		view.addEventListener('click', function (e) {
			if (swallow && e.detail) { swallow = false; e.preventDefault(); e.stopPropagation(); return; }
			var s = e.target.closest('.slide');
			if (s && e.target.closest('.card')) openSheet(items, slides.indexOf(s), $('.card', s));
		});
		return { go: go, card: function (i) { return $('.card', slides[i]); } };
	}

	/* ---------- Project sheet: grows out of the card, drag down to close ---------- */

	var sheet = $('#sheet'), panel = $('.sheet__panel'), body = $('#sheetBody');
	var open = null;

	function fillSheet() {
		var p = open.items[open.i];
		$$('video', body).forEach(function (v) { watch.unobserve(v); });
		body.innerHTML = '<div class="sheet__art" tabindex="0" role="group" aria-label="Screens" style="--bg:' + p.bg + ';--ink:' + p.ink + '">' + p.art.concat(p.more || []).map(function (a) {
			return '<figure' + (a.word ? ' style="width:auto"' : '') + '>' + shot(a) + (a.cap ? '<figcaption>' + a.cap + '</figcaption>' : '') + '</figure>';
		}).join('') + '</div><div class="sheet__text"><p class="card__meta">' + p.meta + '</p><h2 class="serif" id="sheetTitle">' + p.title + '</h2><p>' + p.sum + '</p>' + nums(p) +
			(p.links || []).map(function (l) { return '<a class="btn" target="_blank" rel="noopener" href="' + url(l[1]) + '">' + l[0] + '</a>'; }).join('') +
			(p.note ? '<p class="note">' + p.note + '</p>' : '') + '</div>';
		wake(body);
		body.scrollTop = 0;
	}

	function fromCard(card) {
		var c = card.getBoundingClientRect(), p = panel.getBoundingClientRect();
		return { transformOrigin: '0 0', transform: 'translate(' + (c.left - p.left) + 'px,' + (c.top - p.top) + 'px) scale(' + c.width / p.width + ',' + c.height / p.height + ')' };
	}

	function openSheet(items, i, card) {
		open = { items: items, i: i, card: card, home: i };
		fillSheet();
		sheet.showModal();
		root.style.overflow = 'hidden';
		if (still.matches) return;
		panel.animate([fromCard(card), { transformOrigin: '0 0', transform: 'none' }], { duration: 620, easing: EASE });
		body.animate([{ opacity: 0 }, { opacity: 0, offset: 0.2 }, { opacity: 1 }], { duration: 420, easing: 'ease-out' });
	}

	function closeSheet(from) {
		if (!open || sheet.classList.contains('is-closing')) return;
		var back = open.i === open.home ? fromCard(open.card) : { transform: 'translateY(105%)' };
		var end = function () {
			sheet.classList.remove('is-closing');
			sheet.close();
		};
		if (still.matches) return end();
		sheet.classList.add('is-closing');
		var a = panel.animate([{ transformOrigin: '0 0', transform: from ? 'translateY(' + from + 'px)' : 'none' }, Object.assign({ opacity: 0.2 }, back)], { duration: 380, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'forwards' });
		a.onfinish = function () { end(); a.cancel(); };
	}

	sheet.addEventListener('close', function () {
		root.style.overflow = '';
		body.innerHTML = '';
		open = null;
		document.dispatchEvent(new Event('lt:resume'));
	});
	sheet.addEventListener('cancel', function (e) { e.preventDefault(); closeSheet(); });
	sheet.addEventListener('click', function (e) { if (e.target === sheet) closeSheet(); });
	$('.sheet__x').onclick = function () { closeSheet(); };

	function turn(d) {
		open.i = (open.i + d + open.items.length) % open.items.length;
		fillSheet();
		if (!still.matches) body.animate([{ opacity: 0, transform: 'translateX(' + d * 48 + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: EASE });
	}
	$('.sheet__nav--prev').onclick = function () { turn(-1); };
	$('.sheet__nav--next').onclick = function () { turn(1); };
	sheet.addEventListener('keydown', function (e) {
		if (e.target.closest('.sheet__art')) return;
		if (e.key === 'ArrowLeft') turn(-1);
		if (e.key === 'ArrowRight') turn(1);
	});

	(function () {
		var grip = $('.sheet__grip'), y0 = null, dy = 0, moved = false;
		grip.addEventListener('pointerdown', function (e) { y0 = e.clientY; dy = 0; moved = false; grip.setPointerCapture(e.pointerId); });
		grip.addEventListener('pointermove', function (e) {
			if (y0 === null) return;
			dy = Math.max(0, e.clientY - y0);
			if (dy > 4) moved = true;
			panel.style.transform = 'translateY(' + dy + 'px)';
		});
		function up() {
			if (y0 === null) return;
			y0 = null;
			panel.style.transform = '';
			if (dy > 120) closeSheet(dy);
			else if (moved && !still.matches) panel.animate([{ transform: 'translateY(' + dy + 'px)' }, { transform: 'none' }], { duration: 420, easing: EASE });
		}
		grip.addEventListener('pointerup', up);
		grip.addEventListener('pointercancel', up);
		grip.onclick = function () { if (!moved) closeSheet(); };
	})();

	var works = cardRow($('#works'), WORKS);
	cardRow($('#side'), QUESTS);
	$$('[data-goto]').forEach(function (a) { a.addEventListener('click', function () { works.go(+a.dataset.goto); }); });

	/* ---------- Photo fan ---------- */

	(function () {
		var section = $('#outside'), track = $('.fan__track');
		track.innerHTML = PHOTOS.map(function (p) {
			return '<div class="photo"><div class="photo__tilt"><div class="photo__face"><img src="assets/about/photo-' + p[0] + '.webp" alt="' + p[1] + '" loading="lazy" draggable="false"><p>' + p[2] + '</p></div>' +
				'<div class="photo__face photo__back"><h3 class="serif">' + p[3] + '</h3><p>' + p[4] + '</p></div></div></div>';
		}).join('');
		var cards = $$('.photo', track), n = cards.length;
		var at = 0, to = 0, raf = 0, drag = null, moved = false, inView = false, hover = false;
		var off = function (i, from) { var d = (((i - from + n / 2) % n) + n) % n; return d - n / 2; };
		var wrap = function (i) { return ((Math.round(i) % n) + n) % n; };
		var bars = makeBars($('.bars', section), PHOTOS.map(function (p) { return p[2]; }), function (i) { go(to + off(i, to)); });

		function paint() {
			var gap = Math.min(300, innerWidth * 0.7);
			cards.forEach(function (c, i) {
				var d = off(i, at), k = Math.abs(d);
				c.style.transform = 'translate(' + d * gap + 'px,' + d * d * 24 + 'px) rotate(' + d * 7 + 'deg)';
				c.style.zIndex = Math.round((n - k) * 10);
				c.style.opacity = clamp((n / 2 - k) * 2.5, 0, 1);
			});
		}
		function go(i) {
			to = i;
			cards.forEach(function (c) { c.classList.remove('is-back'); });
			bars.set(wrap(to));
			cancelAnimationFrame(raf);
			(function step() {
				at += (to - at) * (still.matches ? 1 : 0.13);
				if (Math.abs(to - at) < 0.002) { at = to; raf = 0; paint(); tick(); return; }
				paint();
				raf = requestAnimationFrame(step);
			})();
		}
		function tick() {
			if (!inView || hover || drag || raf || document.hidden || $('dialog[open]') || $('.is-back', track) || section.matches(':has(:focus-visible)')) return bars.pause();
			bars.run(wrap(to), 5000, function () { go(to + 1); });
		}
		new IntersectionObserver(function (e) { inView = e[e.length - 1].isIntersecting; tick(); }, { threshold: 0.3 }).observe(track);
		document.addEventListener('lt:resume', tick);
		document.addEventListener('visibilitychange', tick);
		section.addEventListener('focusout', function () { requestAnimationFrame(tick); });
		addEventListener('resize', paint);

		track.addEventListener('pointerdown', function (e) { if (e.button) return; drag = { x: e.clientX, at: at, id: e.pointerId }; moved = false; cancelAnimationFrame(raf); raf = 0; });
		track.addEventListener('pointermove', function (e) {
			if (drag) {
				var dx = e.clientX - drag.x;
				if (!moved && Math.abs(dx) > 6) { moved = true; track.setPointerCapture(e.pointerId); }
				if (moved) { at = drag.at - dx / 300; paint(); }
				return;
			}
			if (e.pointerType !== 'mouse') return;
			var c = e.target.closest('.photo');
			hover = !!c;
			tick();
			cards.forEach(function (o) { if (o !== c) { o.style.removeProperty('--rx'); o.style.removeProperty('--ry'); } });
			if (!c || still.matches) return;
			var r = c.getBoundingClientRect();
			c.style.setProperty('--rx', (-(2 * (e.clientY - r.top) / r.height - 1) * 7).toFixed(1) + 'deg');
			c.style.setProperty('--ry', ((2 * (e.clientX - r.left) / r.width - 1) * 7).toFixed(1) + 'deg');
		});
		function up() { if (!drag) return; drag = null; if (moved) go(Math.round(at)); else if (at !== to) go(to); else tick(); }
		track.addEventListener('pointerup', up);
		track.addEventListener('pointercancel', up);
		track.addEventListener('pointerleave', function () { hover = false; cards.forEach(function (c) { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); }); tick(); });
		track.addEventListener('click', function (e) {
			var c = document.elementFromPoint(e.clientX, e.clientY);
			c = c && c.closest('.photo');
			if (!c || moved) return;
			var d = off(cards.indexOf(c), to);
			if (d) go(to + d); else { c.classList.toggle('is-back'); tick(); }
		});
		track.addEventListener('keydown', function (e) {
			if (e.key === 'ArrowLeft') go(to - 1);
			else if (e.key === 'ArrowRight') go(to + 1);
			else if (e.key === 'Enter' || e.key === ' ') cards[wrap(to)].classList.toggle('is-back');
			else return;
			e.preventDefault();
		});
		paint();
	})();

	/* ---------- Opening name: joined, then split apart ---------- */

	function startPage() {
		root.classList.remove('intro');
		document.dispatchEvent(new Event('lt:resume'));
		setTimeout(flyBird, 900);
	}
	if (root.classList.contains('intro')) {
		var words = $$('#splash span'), splash = $('#splash'), skipped = false;
		var fonts = document.fonts ? Promise.race([document.fonts.load('600 100px "Playfair Display"', 'Linh'), new Promise(function (r) { setTimeout(r, 700); })]) : Promise.resolve();
		var finish = function () { if (skipped) return; skipped = true; startPage(); };
		// Never leave the page behind the curtain, whatever happens to the animation.
		setTimeout(finish, 4000);
		fonts.catch(function () {}).then(function () {
			splash.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: 'ease-out' });
			words.forEach(function (w, i) {
				w.animate([{ transform: 'none' }, { transform: 'translateX(' + (i ? 100 : -100) + 'vw)' }], { delay: 800, duration: 1050, easing: 'cubic-bezier(.76, 0, .16, 1)', fill: 'forwards' });
			});
			splash.animate([{ backgroundColor: getComputedStyle(splash).backgroundColor }, { backgroundColor: 'transparent' }], { delay: 1150, duration: 500, fill: 'forwards' });
			$$('.hero .line, .timeline li, .bento__box').forEach(function (l, i) {
				l.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { delay: 1280 + i * 70, duration: 560, easing: 'cubic-bezier(.2, .8, .2, 1)', fill: 'backwards' });
			});
			setTimeout(finish, 1900);
		});
		splash.onclick = finish;
	} else startPage();

	/* ---------- Hovering the name cycles its lettering ---------- */

	(function () {
		var el = $('#name'), timer, i = 0;
		var faces = ['italic 600 1em "Playfair Display",serif', '700 1em Inter,sans-serif', '600 1em ui-monospace,Menlo,monospace', '400 1em Inter,sans-serif', 'italic 700 1em Georgia,serif', '600 1em "Playfair Display",serif'];
		el.addEventListener('pointerenter', function () {
			if (still.matches || timer) return;
			var w = el.offsetWidth;
			el.style.width = w + 'px';
			el.style.whiteSpace = 'nowrap';
			timer = setInterval(function () {
				el.style.font = faces[i++ % faces.length];
				el.style.lineHeight = 'inherit';
				el.style.transform = 'scaleX(' + w / Math.max(w, el.scrollWidth) + ')';
			}, 170);
		});
		el.addEventListener('pointerleave', function () { clearInterval(timer); timer = 0; el.removeAttribute('style'); });
	})();

	/* ---------- Logo: click to flip, hover for petals ---------- */

	(function () {
		var logo = $('#logo'), last = 0;
		logo.onclick = function () { logo.classList.toggle('is-flipped'); rain(); };
		logo.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') rain(); });
		function rain() {
			if (still.matches || Date.now() - last < 2500) return;
			last = Date.now();
			var layer = document.createElement('div');
			layer.className = 'petals';
			document.body.append(layer);
			var colours = ['#f7a8c4', '#ffd43b', '#b9c8ff', '#ff9d7a'];
			for (var k = 0; k < 34; k++) {
				var p = document.createElement('i'), s = 16 + Math.random() * 20, c = colours[k % 4];
				p.innerHTML = '<svg width="' + s + '" height="' + s + '" viewBox="-12 -12 24 24">' + [0, 72, 144, 216, 288].map(function (a) { return '<ellipse cy="-6.5" rx="4" ry="5.5" fill="' + c + '" transform="rotate(' + a + ')"/>'; }).join('') + '<circle r="3" fill="#fff6d6"/></svg>';
				p.style.left = Math.random() * 100 + '%';
				layer.append(p);
				p.animate([{ transform: 'translate(0,0) rotate(0)' }, { transform: 'translate(' + (Math.random() * 160 - 80) + 'px,' + (innerHeight + 90) + 'px) rotate(' + (Math.random() * 720 - 360) + 'deg)' }], { delay: Math.random() * 900, duration: 2200 + Math.random() * 1800, easing: 'cubic-bezier(.4, .1, .8, .9)', fill: 'both' });
			}
			setTimeout(function () { layer.remove(); }, 5000);
		}
	})();

	/* ---------- One bird, one visit: lands on the headline, leaves when approached ---------- */

	function flyBird() {
		if (still.matches || scrollY > 200) return;
		var bird = $('#bird'), zone = $('#heroZone'), name = $('#name');
		bird.innerHTML = '<g fill="currentColor"><path d="M8 30c8-8 18-11 28-9 5-6 13-5 15 1l7 2-7 2c-2 9-13 14-24 11C19 35 13 36 2 42z"/><path class="w" d="M38 24C32 10 24 3 12 0c2 12 8 22 20 28z"/><path class="w2" opacity=".6" d="M36 24C38 11 34 3 27-3c-4 10-4 19 3 28z"/></g><circle cx="47" cy="22" r="1.5" fill="#fff"/><path class="legs" d="M27 37v7M32 37v7" stroke="#d98a3a" stroke-width="1.6" fill="none"/>';
		var wings = $$('.w, .w2', bird), legs = $('.legs', bird);
		var z = zone.getBoundingClientRect(), r = name.getBoundingClientRect();
		var perch = { x: r.left - z.left + r.width * 0.86, y: r.top - z.top + r.height * 0.24 };
		var start = null, phase = 'in', t1 = 0;
		var from = { x: -60, y: perch.y + 130 }, out = { x: z.width + 80, y: -140 };
		var q = function (a, b, c, t) { return (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c; };
		bird.style.visibility = 'visible';
		function leave() { if (phase === 'sit') { phase = 'out'; start = null; } }
		function near(e) { var b = bird.getBoundingClientRect(); if (Math.hypot(e.clientX - b.left - 27, e.clientY - b.top - 20) < 70) leave(); }
		addEventListener('pointermove', near, { passive: true });
		requestAnimationFrame(function step(now) {
			if (start === null) start = now;
			var t = now - start, x = perch.x, y = perch.y, flap = 1, tilt = 0;
			if (phase === 'in') {
				var k = Math.min(1, t / 2300), e = 1 - Math.pow(1 - k, 2.4);
				x = q(from.x, perch.x * 0.55, perch.x, e); y = q(from.y, perch.y - 190, perch.y, e);
				flap = Math.cos(t / (55 + 40 * k)); tilt = (1 - e) * -16;
				if (k === 1) { phase = 'sit'; start = now; t1 = 9000; }
			} else if (phase === 'sit') {
				flap = 0.22; tilt = Math.sin(t / 900) > 0.93 ? 12 : 0;
				if (t > t1) leave();
			} else {
				var m = Math.min(1, t / 1900), g = m * m;
				x = q(perch.x, perch.x + 160, out.x, g); y = q(perch.y, perch.y - 40, out.y, g);
				flap = Math.cos(t / 60); tilt = -14;
				if (m === 1) { bird.style.visibility = 'hidden'; removeEventListener('pointermove', near); return; }
			}
			bird.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(' + tilt + 'deg)';
			wings.forEach(function (w) { w.style.transform = 'scaleY(' + flap + ')'; w.style.transformOrigin = '34px 26px'; });
			legs.style.opacity = phase === 'sit' ? 1 : 0;
			requestAnimationFrame(step);
		});
	}

	/* ---------- Bio: full or summarised ---------- */

	(function () {
		var box = $('#bio'), full = $('#bioFull'), short = $('#bioShort'), status = $('#bioStatus'), timer;
		function show(next, prev, move) {
			var h = box.offsetHeight;
			status.hidden = true;
			box.classList.remove('is-summing');
			prev.hidden = true; next.hidden = false;
			if (!move) return;
			box.animate([{ height: h + 'px' }, { height: box.offsetHeight + 'px' }], { duration: 480, easing: EASE });
			$$('p, li', next).forEach(function (l, i) {
				l.animate([{ opacity: 0, filter: 'blur(5px)', transform: 'translateY(8px)' }, { opacity: 1, filter: 'blur(0)', transform: 'none' }], { duration: 340, delay: i * 48, easing: EASE, fill: 'backwards' });
			});
		}
		$('#bioToggle').addEventListener('change', function (e) {
			clearTimeout(timer);
			var move = !still.matches;
			if (e.target.value === 'full') return show(full, short, move);
			if (!move) return show(short, full, false);
			status.hidden = false;
			box.classList.add('is-summing');
			timer = setTimeout(function () { show(short, full, true); }, 1450);
		});
	})();

	/* ---------- Meadow: blades lean away from the pointer and spring back ---------- */

	(function () {
		var box = $('#meadow'), cv = $('canvas', box), g = cv.getContext('2d');
		var blades = [], W = 0, H = 0, on = false, mx = -999, my = 0, mv = 0, raf = 0;
		function rnd(i) { var x = Math.sin(i * 127.1) * 43758.5453; return x - Math.floor(x); }
		function size() {
			W = box.clientWidth; H = box.clientHeight;
			var d = Math.min(2, devicePixelRatio || 1);
			cv.width = W * d; cv.height = H * d;
			g.setTransform(d, 0, 0, d, 0, 0);
			blades = [];
			for (var i = 0, n = Math.min(520, W / 3.4); i < n; i++) {
				blades.push({ x: (i + rnd(i)) / n * W, h: 45 + rnd(i + 9) * 85, w: 1.6 + rnd(i + 3) * 2.2, p: rnd(i + 5) * 6.28, b: 0, v: 0, f: rnd(i + 17) > 0.9 ? Math.floor(rnd(i + 23) * 4) + 1 : 0, s: rnd(i + 31) });
			}
			draw(0);
		}
		var tint = ['', '#f7a8c4', '#ffd43b', '#b9c8ff', '#ff9d7a'];
		function draw(t) {
			g.clearRect(0, 0, W, H);
			g.fillStyle = getComputedStyle(root).getPropertyValue('--b-grass');
			blades.forEach(function (b) {
				var wind = still.matches ? 0 : Math.sin(t / 1400 + b.x / 170) * 7 + Math.sin(t / 430 + b.p) * 1.8;
				var dx = b.x - mx, reach = 90;
				var push = Math.abs(dx) < reach && my > -30 ? (dx < 0 ? -1 : 1) * (1 - Math.abs(dx) / reach) * 46 + mv * 0.6 * (1 - Math.abs(dx) / reach) : 0;
				b.v = (b.v + (push - b.b) * 0.09) * 0.84;
				b.b += b.v;
				var lean = b.b + wind, tx = b.x + lean, ty = H - b.h + Math.abs(lean) * 0.35;
				g.globalAlpha = 0.45 + b.s * 0.55;
				g.beginPath();
				g.moveTo(b.x - b.w, H);
				g.quadraticCurveTo(b.x - b.w * 0.5 + lean * 0.2, H - b.h * 0.55, tx, ty);
				g.quadraticCurveTo(b.x + b.w * 0.8 + lean * 0.2, H - b.h * 0.5, b.x + b.w, H);
				g.fill();
				if (b.f) {
					var keep = g.fillStyle;
					g.globalAlpha = 1;
					g.fillStyle = tint[b.f];
					for (var k = 0; k < 5; k++) { g.beginPath(); g.arc(tx + Math.cos(k * 1.257) * 4.4, ty + Math.sin(k * 1.257) * 4.4, 3.5, 0, 7); g.fill(); }
					g.fillStyle = '#fff6d6';
					g.beginPath(); g.arc(tx, ty, 2.5, 0, 7); g.fill();
					g.fillStyle = keep;
				}
			});
			mv *= 0.9;
		}
		function loop(t) { draw(t); raf = on && !still.matches ? requestAnimationFrame(loop) : 0; }
		new IntersectionObserver(function (e) { on = e[e.length - 1].isIntersecting; if (on && !raf && !still.matches) raf = requestAnimationFrame(loop); }).observe(box);
		new ResizeObserver(size).observe(box);
		addEventListener('pointermove', function (e) {
			if (!on) return;
			var r = box.getBoundingClientRect(), x = e.clientX - r.left;
			mv = clamp(x - mx, -40, 40); mx = x; my = e.clientY - r.top;
		}, { passive: true });
		document.addEventListener('lt:mode', function () { draw(performance.now()); });
	})();

	/* ---------- Dock, scroll progress, active section ---------- */

	var dock = $('#dock'), mark = $('#dockMark'), tip = $('#tip'), tipGone = false;
	var links = $$('a[data-sec]', dock);

	function onScroll() {
		var max = root.scrollHeight - innerHeight;
		$('#progress').style.transform = 'scaleX(' + (max > 0 ? clamp(scrollY / max, 0, 1) : 0) + ')';
		var show = scrollY > innerHeight * 0.35 && $('#meadow').getBoundingClientRect().top > innerHeight - 60;
		if (dock.classList.contains('is-on') !== show) {
			dock.classList.toggle('is-on', show);
			dock.inert = !show;
			if (!show) togglePlan(false);
			else if (!tipGone) setTimeout(function () { if (!tipGone) tip.hidden = false; }, 1600);
		}
		var now = null;
		links.forEach(function (a) { if ($('#' + a.dataset.sec).getBoundingClientRect().top < innerHeight * 0.45) now = a; });
		links.forEach(function (a) { a.classList.toggle('is-now', a === now); if (a === now) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
		mark.style.opacity = now ? 1 : 0;
		if (now) { mark.style.width = now.offsetWidth + 'px'; mark.style.transform = 'translateX(' + now.offsetLeft + 'px)'; }

		// Flip the pill's colours while it sits on a dark card or a dark page.
		var y = innerHeight - 45, dark = root.dataset.mode === 'dark';
		$$('.card').some(function (c) {
			var r = c.getBoundingClientRect();
			if (r.top > y || r.bottom < y || r.left > innerWidth / 2 || r.right < innerWidth / 2) return false;
			dark = c.style.getPropertyValue('--ink') === '#ffffff';
			return true;
		});
		dock.classList.toggle('over-dark', dark);
		if (max > 400 && scrollY > max - 120) ring();
	}
	var queued = false;
	function queue() { if (!queued) { queued = true; requestAnimationFrame(function () { queued = false; onScroll(); }); } }
	addEventListener('scroll', queue, { passive: true });
	addEventListener('resize', queue);
	$$('.row__view').forEach(function (v) { v.addEventListener('scroll', queue, { passive: true }); });

	/* ---------- Mobile menu ---------- */

	(function () {
		var b = $('#burger'), m = $('#menu');
		function set(o) { m.classList.toggle('is-open', o); b.setAttribute('aria-expanded', String(o)); b.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); }
		b.onclick = function () { set(!m.classList.contains('is-open')); };
		m.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
		document.addEventListener('pointerdown', function (e) { if (!e.target.closest('.topnav')) set(false); });
		document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && m.classList.contains('is-open')) { set(false); b.focus(); } });
	})();

	/* ---------- Light and dark ---------- */

	(function () {
		var b = $('#modeBtn');
		function set(dark) {
			if (dark) root.dataset.mode = 'dark'; else delete root.dataset.mode;
			b.setAttribute('aria-pressed', String(dark));
			try { localStorage.setItem('lt-mode', dark ? 'dark' : 'light'); } catch (e) {}
			document.dispatchEvent(new Event('lt:mode'));
			onScroll();
		}
		b.setAttribute('aria-pressed', String(root.dataset.mode === 'dark'));
		b.onclick = function () {
			var dark = root.dataset.mode !== 'dark';
			if (!document.startViewTransition || still.matches) return set(dark);
			var r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
			root.style.setProperty('--mode-at', x + 'px ' + y + 'px');
			root.style.setProperty('--mode-r', Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))) + 'px');
			root.classList.add('mode-reveal');
			var t = document.startViewTransition(function () { set(dark); });
			t.ready.catch(function () {});
			t.finished.finally(function () { root.classList.remove('mode-reveal'); });
		};
	})();

	/* ---------- Soft tick on links and buttons ---------- */

	(function () {
		var b = $('#soundBtn'), AC = window.AudioContext || window.webkitAudioContext, ctx, last = 0, on = true;
		if (!AC) { b.hidden = true; return; }
		try { on = localStorage.getItem('lt-sound') !== 'off'; } catch (e) {}
		b.setAttribute('aria-pressed', String(on));
		function play(pitch, vol) {
			if (!on || !ctx || ctx.state !== 'running' || performance.now() - last < 55) return;
			last = performance.now();
			var o = ctx.createOscillator(), a = ctx.createGain(), t = ctx.currentTime;
			o.type = 'triangle';
			o.frequency.setValueAtTime(pitch, t);
			o.frequency.exponentialRampToValueAtTime(pitch * 0.45, t + 0.03);
			a.gain.setValueAtTime(vol, t);
			a.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);
			o.connect(a).connect(ctx.destination);
			o.start(t); o.stop(t + 0.04);
		}
		document.addEventListener('pointerdown', function () {
			if (!on) return;
			ctx = ctx || new AC();
			if (ctx.state !== 'running') ctx.resume().catch(function () {});
		}, true);
		document.addEventListener('click', function (e) { if (e.target.closest('a[href], button, label, .card, .photo, .room')) play(620, 0.09); }, true);
		document.addEventListener('pointerover', function (e) {
			if (e.pointerType === 'touch' || e.buttons) return;
			var l = e.target.closest('a[href], .dock__bar button');
			if (l && !l.contains(e.relatedTarget)) play(980, 0.03);
		});
		b.onclick = function () {
			on = !on;
			b.setAttribute('aria-pressed', String(on));
			try { localStorage.setItem('lt-sound', on ? 'on' : 'off'); } catch (e) {}
		};
	})();

	/* ---------- House plan ---------- */

	var plan = $('#plan'), planBtn = $('#planBtn');
	function togglePlan(o) {
		plan.classList.toggle('is-open', o);
		plan.inert = !o;
		planBtn.setAttribute('aria-expanded', String(o));
	}
	(function () {
		function room(id, name, x, y, w, h, fill, inside) {
			return '<g class="room" data-to="' + id + '" data-x="' + (x + w / 2) + '" data-y="' + (y + h - 48) + '" tabindex="0" role="button" aria-label="' + name + '"><rect class="floor" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"/>' + inside + '<text x="' + (x + 14) + '" y="' + (y + 28) + '">' + name + '</text></g>';
		}
		plan.innerHTML = '<svg viewBox="0 0 560 380">' +
			'<defs><radialGradient id="lamp" gradientUnits="userSpaceOnUse" cx="280" cy="190" r="150"><stop offset="0" stop-color="#0a1030" stop-opacity="0"/><stop offset="1" stop-color="#0a1030" stop-opacity=".62"/></radialGradient></defs>' +
			room('works', 'Study: Selected works', 6, 6, 300, 180, '#ffe58a', '<rect x="170" y="54" width="120" height="44" rx="5" fill="#a8743f"/><rect x="208" y="58" width="44" height="28" rx="3" fill="#343a46"/><rect x="211" y="61" width="38" height="20" fill="#9bb4ff"/><rect x="20" y="46" width="22" height="100" rx="3" fill="#8a5a2f"/><path d="M24 52h14v18H24zM24 74h14v12H24zM24 90h14v22H24zM24 116h14v24H24z" fill="#4770f1"/>') +
			room('side', 'Workshop: Side quests', 312, 6, 242, 180, '#cfe5d8', '<rect x="450" y="60" width="90" height="100" rx="6" fill="#c89a63"/><circle cx="480" cy="92" r="13" fill="#fff"/><path d="M500 118l24 18M524 118l-24 18" stroke="#fff" stroke-width="5"/><rect x="326" y="60" width="54" height="34" rx="4" fill="#ff9d7a"/><rect x="336" y="68" width="34" height="18" fill="#fff6d6"/>') +
			room('about', 'Living room: About', 6, 192, 250, 182, '#ffd9e4', '<rect x="24" y="250" width="54" height="104" rx="14" fill="#c96a8b"/><rect x="38" y="258" width="40" height="42" rx="8" fill="#e58eab"/><rect x="38" y="304" width="40" height="42" rx="8" fill="#e58eab"/><ellipse cx="160" cy="312" rx="56" ry="38" fill="#fff" opacity=".7"/><rect x="138" y="296" width="44" height="32" rx="6" fill="#a8743f"/>') +
			room('contact', 'Flower garden: Say hi', 262, 192, 292, 182, '#b9dda4', [[430, 246], [462, 268], [500, 240], [524, 286], [486, 314], [446, 330], [520, 340], [300, 340], [334, 352]].map(function (p, i) { var c = ['#f7a8c4', '#ffd43b', '#fff', '#ff9d7a'][i % 4]; return '<g transform="translate(' + p + ')">' + [0, 72, 144, 216, 288].map(function (a) { return '<ellipse cy="-8" rx="5" ry="7" fill="' + c + '" transform="rotate(' + a + ')"/>'; }).join('') + '<circle r="4" fill="#e8a013"/></g>'; }).join('')) +
			'<path d="M3 3h554v374H3zM309 6v64M309 116v70M6 189h110M166 189h180M396 189h158M259 192v60M259 302v72" fill="none" stroke="#343a46" stroke-width="6"/>' +
			'<rect class="night" x="3" y="3" width="554" height="374" fill="url(#lamp)" style="pointer-events:none"/>' +
			'<image class="cat" href="assets/about/diary-3.webp" x="-26" y="-26" width="52" height="52" style="transform:translate(206px,318px)"/>' +
			'<g class="drag" data-x="230" data-y="128" transform="translate(230 128)"><rect x="-17" y="-15" width="34" height="32" rx="9" fill="#4770f1"/><rect x="-19" y="9" width="38" height="11" rx="5" fill="#2f50bd"/></g>' +
			'<g class="drag" data-x="214" data-y="226" transform="translate(214 226)"><circle r="15" fill="#c56b3e"/><g fill="#3f8f5a"><ellipse cy="-11" rx="7" ry="13"/><ellipse cy="-11" rx="7" ry="13" transform="rotate(120)"/><ellipse cy="-11" rx="7" ry="13" transform="rotate(240)"/></g></g></svg>';
		var svg = $('svg', plan), cat = $('.cat', plan), lamp = $('#lamp', plan), held = null;
		function pt(e) { var m = svg.getScreenCTM().inverse(); return new DOMPoint(e.clientX, e.clientY).matrixTransform(m); }
		function walk(x, y) { cat.style.transform = 'translate(' + x + 'px,' + y + 'px)'; }
		$$('.room', plan).forEach(function (r) {
			var visit = function () { togglePlan(false); $('#' + r.dataset.to).scrollIntoView({ behavior: still.matches ? 'instant' : 'smooth' }); };
			r.addEventListener('pointerenter', function () { walk(r.dataset.x, r.dataset.y); });
			r.addEventListener('focus', function () { walk(r.dataset.x, r.dataset.y); });
			r.addEventListener('click', visit);
			r.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); visit(); } });
		});
		$$('.drag', plan).forEach(function (d) {
			d.addEventListener('pointerdown', function (e) { held = d; svg.setPointerCapture(e.pointerId); e.preventDefault(); });
		});
		svg.addEventListener('pointermove', function (e) {
			var p = pt(e);
			lamp.setAttribute('cx', p.x); lamp.setAttribute('cy', p.y);
			if (held) held.setAttribute('transform', 'translate(' + clamp(p.x, 26, 534) + ' ' + clamp(p.y, 26, 354) + ')');
		});
		['pointerup', 'pointercancel'].forEach(function (t) { svg.addEventListener(t, function () { held = null; }); });
		planBtn.onclick = function () { tipGone = true; tip.hidden = true; togglePlan(!plan.classList.contains('is-open')); };
		$('button', tip).onclick = function () { tipGone = true; tip.hidden = true; };
		document.addEventListener('pointerdown', function (e) { if (!e.target.closest('#dock')) togglePlan(false); });
		document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && plan.classList.contains('is-open')) { togglePlan(false); planBtn.focus(); } });
	})();

	/* ---------- Call at the end of the page, at most every 30 seconds ---------- */

	var lastCall = -Infinity;
	function ring() {
		var call = $('#call');
		if (call.open || $('dialog[open]') || root.classList.contains('intro') || performance.now() - lastCall < 30000) return;
		lastCall = performance.now();
		$('.call__in', call).hidden = false;
		$('.call__msg', call).hidden = true;
		call.showModal();
	}
	(function () {
		var call = $('#call');
		var end = function () { lastCall = performance.now(); call.close(); document.dispatchEvent(new Event('lt:resume')); };
		$('.call__in .call__no').onclick = end;
		$('.call__msg .call__no').onclick = end;
		$('.call__yes').onclick = function () { $('.call__in', call).hidden = true; $('.call__msg', call).hidden = false; $('.call__msg .call__no').focus(); };
		call.addEventListener('click', function (e) { if (e.target === call) end(); });
		call.addEventListener('cancel', function () { lastCall = performance.now(); });
	})();

	onScroll();
})();
