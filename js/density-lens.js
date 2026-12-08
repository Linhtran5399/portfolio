/* Density lens: a round magnifier that follows the pointer over case-study images.
   Mouse/trackpad only, and off when the reader prefers reduced motion. */
(function () {
	'use strict';

	var LENS_SIZE = 160; // px, diameter
	var ZOOM = 2;        // magnification of the image as rendered
	var MIN_SIZE = 120;  // px, skip icons, logos and other small images

	if (!window.matchMedia) return;
	if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	var lens = document.createElement('div');
	lens.className = 'density-lens';
	lens.setAttribute('aria-hidden', 'true');
	lens.style.width = lens.style.height = LENS_SIZE + 'px';
	document.body.appendChild(lens);

	var active = null; // { img, src }
	var pointer = { x: 0, y: 0 };
	var frame = 0;

	// Content images only: decorative ones (alt="") and the lightbox are skipped.
	function isCandidate(img) {
		return img.getAttribute('alt') && !img.closest('dialog');
	}

	// The box the picture is actually painted in, accounting for object-fit.
	function contentBox(img) {
		var r = img.getBoundingClientRect();
		var fit = getComputedStyle(img).objectFit;
		var nw = img.naturalWidth, nh = img.naturalHeight;
		if (!nw || !nh || (fit !== 'cover' && fit !== 'contain')) {
			return { left: r.left, top: r.top, width: r.width, height: r.height, clip: r };
		}
		var scale = fit === 'cover'
			? Math.max(r.width / nw, r.height / nh)
			: Math.min(r.width / nw, r.height / nh);
		var w = nw * scale, h = nh * scale;
		// object-position is centred everywhere on these pages.
		return { left: r.left + (r.width - w) / 2, top: r.top + (r.height - h) / 2, width: w, height: h, clip: r };
	}

	function render() {
		frame = 0;
		if (!active) return;
		var box = contentBox(active.img);
		var c = box.clip;
		var x = pointer.x, y = pointer.y;
		// Outside the visible image (or the empty bands of object-fit: contain): hide.
		var inside = x >= Math.max(c.left, box.left) && x <= Math.min(c.right, box.left + box.width) &&
			y >= Math.max(c.top, box.top) && y <= Math.min(c.bottom, box.top + box.height);
		lens.classList.toggle('is-visible', inside);
		if (!inside) return;

		var half = LENS_SIZE / 2;
		lens.style.transform = 'translate3d(' + (x - half) + 'px,' + (y - half) + 'px,0)';
		lens.style.backgroundSize = (box.width * ZOOM) + 'px ' + (box.height * ZOOM) + 'px';
		lens.style.backgroundPosition =
			(half - (x - box.left) * ZOOM) + 'px ' + (half - (y - box.top) * ZOOM) + 'px';
	}

	function schedule(e) {
		pointer.x = e.clientX;
		pointer.y = e.clientY;
		if (!frame) frame = requestAnimationFrame(render);
	}

	function setSource(src) {
		lens.style.backgroundImage = 'url("' + src.replace(/"/g, '%22') + '")';
	}

	function enter(e) {
		var img = e.currentTarget;
		var r = img.getBoundingClientRect();
		if (r.width < MIN_SIZE || r.height < MIN_SIZE || !img.complete || !img.naturalWidth) return;

		active = { img: img };
		setSource(img.currentSrc || img.src);

		// Where a sharper file is linked (click-to-enlarge), swap it in once loaded.
		var link = img.closest('a[href]');
		var hiRes = link && /\.(webp|png|jpe?g|avif)$/i.test(link.getAttribute('href')) ? link.href : null;
		if (hiRes) {
			var pre = new Image();
			pre.onload = function () { if (active && active.img === img) setSource(hiRes); };
			pre.src = hiRes;
		}
		schedule(e);
	}

	function leave() {
		active = null;
		lens.classList.remove('is-visible');
	}

	Array.prototype.forEach.call(document.querySelectorAll('main img'), function (img) {
		if (!isCandidate(img)) return;
		img.addEventListener('pointerenter', enter);
		img.addEventListener('pointermove', function (e) { if (active) schedule(e); });
		img.addEventListener('pointerleave', leave);
	});

	// Scrolling moves the image under a still pointer; a click may open the lightbox.
	window.addEventListener('scroll', function () { if (active && !frame) frame = requestAnimationFrame(render); }, { passive: true });
	document.addEventListener('pointerdown', leave);
})();
