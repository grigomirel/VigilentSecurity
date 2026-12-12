(function () {
    'use strict';

    var track = document.querySelector('.sector-viewport .sector-track');
    if (!track || !track.animate) return;

    var list = track.querySelector('.sector-list');
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    var copy = list.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.inert = true;
    copy.querySelectorAll('img').forEach(function (image) { image.alt = ''; });

    // Both lists include the trailing gap, so half the track is one complete loop.
    var animation = track.animate(
        [{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }],
        { duration: 90000, iterations: Infinity }
    );

    function applyMotionPreference() {
        if (reducedMotion.matches) {
            animation.cancel();
            copy.remove();
        } else {
            track.appendChild(copy);
            animation.play();
        }
    }

    reducedMotion.addEventListener('change', applyMotionPreference);
    applyMotionPreference();
})();
