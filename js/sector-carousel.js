(function () {
    'use strict';

    var viewport = document.querySelector('.sector-viewport');
    if (!viewport) return;
    var track = viewport.querySelector('.sector-track');
    if (!track.animate) return;

    var list = track.querySelector('.sector-list');
    var button = document.querySelector('.sector-motion');
    var pauseLabel = button.getAttribute('aria-label');
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    var copy = list.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.inert = true;
    copy.querySelectorAll('img').forEach(function (image) { image.alt = ''; });

    // Both lists include the trailing gap, so half the track is one complete loop.
    var duration = 90000;
    var animation = track.animate(
        [{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }],
        { duration: duration, iterations: Infinity }
    );
    animation.pause();
    animation.currentTime = 0;
    var running = false;
    var paused = false;
    var hovered = false;

    function updatePlayback() {
        var shouldRun = !reducedMotion.matches && !paused && !hovered && !viewport.matches(':focus') && !document.hidden;
        if (shouldRun === running) return;
        var period = list.offsetWidth;
        if (!period) return;

        if (shouldRun) {
            animation.currentTime = (viewport.scrollLeft % period) / period * duration;
            viewport.scrollLeft = 0;
            animation.play();
        } else {
            // Transfer the visible position to native scrolling before the visitor browses.
            var offset = viewport.getBoundingClientRect().left - track.getBoundingClientRect().left;
            animation.pause();
            animation.currentTime = 0;
            viewport.scrollLeft = Math.max(0, offset) % period;
        }
        running = shouldRun;
        viewport.classList.toggle('is-running', running);
    }

    function setPaused(value) {
        paused = value;
        var label = paused ? button.dataset.resumeLabel : pauseLabel;
        button.setAttribute('aria-label', label);
        button.title = label;
        button.classList.toggle('is-paused', paused);
        updatePlayback();
    }

    function applyMotionPreference() {
        if (reducedMotion.matches) {
            updatePlayback();
            var offset = viewport.scrollLeft % list.offsetWidth;
            copy.remove();
            viewport.scrollLeft = offset;
        } else {
            track.appendChild(copy);
        }
        button.hidden = reducedMotion.matches;
        updatePlayback();
    }

    button.title = pauseLabel;
    button.addEventListener('click', function () { setPaused(!paused); });
    viewport.addEventListener('pointerenter', function (event) {
        hovered = event.pointerType === 'mouse';
        updatePlayback();
    });
    viewport.addEventListener('pointerleave', function () {
        hovered = false;
        updatePlayback();
    });
    viewport.addEventListener('pointerdown', function (event) {
        if (event.pointerType !== 'mouse') setPaused(true);
    });
    viewport.addEventListener('focus', updatePlayback);
    viewport.addEventListener('blur', updatePlayback);
    document.addEventListener('visibilitychange', updatePlayback);
    reducedMotion.addEventListener('change', applyMotionPreference);
    applyMotionPreference();
})();
