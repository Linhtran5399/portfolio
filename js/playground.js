/* Playground: filter projects by shelf. Without JS every project shows and the filters stay hidden. */
(function () {
	'use strict';

	var group = document.querySelector('.pg-filters');
	if (!group) return;

	var buttons = group.querySelectorAll('.pg-filter');
	var cards = document.querySelectorAll('.pg-card');
	var count = document.getElementById('pg-count');
	var empty = document.querySelector('.pg-empty');

	function apply(filter) {
		var shown = 0;
		Array.prototype.forEach.call(cards, function (card) {
			var match = filter === 'all' || card.getAttribute('data-category') === filter;
			card.hidden = !match;
			if (match) shown++;
		});
		Array.prototype.forEach.call(buttons, function (btn) {
			btn.setAttribute('aria-pressed', String(btn.getAttribute('data-filter') === filter));
		});
		if (count) count.textContent = shown + (shown === 1 ? ' project' : ' projects');
		if (empty) empty.hidden = shown > 0;
	}

	group.addEventListener('click', function (e) {
		var btn = e.target.closest('.pg-filter');
		if (btn) apply(btn.getAttribute('data-filter'));
	});

	group.hidden = false;
	apply('all');
})();
