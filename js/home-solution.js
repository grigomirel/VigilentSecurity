(function () {
    'use strict';

    var trustBanner = document.querySelector('.trusted-environments');
    var trustBackdrop = document.querySelector('.trusted-backdrop');
    var trustClose = document.querySelector('.trusted-close');
    var trustHero = document.querySelector('.trust-hero');
    var sessionKey = 'vigilentTrustBannerDismissed';
    var startupTimer = null;
    var revealTimer = null;
    var previousFocus = null;
    var inertBackground = [];

    // The announcement is a viewport takeover, so keep it outside the hero's
    // clipping and stacking context. This also covers content below the hero
    // on tall screens.
    if (trustBackdrop && trustBackdrop.parentNode !== document.body) {
        document.body.appendChild(trustBackdrop);
    }
    if (trustBanner && trustBanner.parentNode !== document.body) {
        document.body.appendChild(trustBanner);
    }

    function setSessionDismissed() {
        try {
            sessionStorage.setItem(sessionKey, 'true');
        } catch (error) {
            // Ignore storage failures gracefully.
        }
    }

    function heroIsVisible() {
        var rect = trustHero.getBoundingClientRect();
        return rect.top < window.innerHeight && rect.bottom > 0;
    }

    function dismissTrustBanner() {
        if (!trustBackdrop.classList.contains('is-visible')) return;
        clearTimeout(revealTimer);
        revealTimer = null;
        trustBanner.classList.remove('is-visible');
        trustBanner.inert = true;
        trustBackdrop.classList.remove('is-visible');
        trustHero.classList.remove('is-takeover-active');
        inertBackground.forEach(function (element) { element.inert = false; });
        inertBackground = [];

        var brand = document.querySelector('.vs-brand');
        var returnTarget = previousFocus && previousFocus !== document.body && previousFocus.isConnected ? previousFocus : brand;
        previousFocus = null;
        if (returnTarget) {
            trustClose.blur();
            returnTarget.focus({ preventScroll: true });
            if (document.activeElement !== returnTarget && brand) brand.focus({ preventScroll: true });
        }
        setSessionDismissed();
    }

    function revealTrustBanner() {
        revealTimer = null;
        if (!heroIsVisible()) {
            dismissTrustBanner();
            return;
        }
        trustBanner.classList.add('is-visible');
        trustBanner.inert = false;
        trustClose.focus({ preventScroll: true });
    }

    function showTrustBanner() {
        startupTimer = null;
        if (!heroIsVisible()) return;
        if (document.querySelector('.vs-links.open, .vs-dropdown.open, .vs-language.open, .vs-lightbox.open, .vs-privacy-dialog.open')) {
            startupTimer = setTimeout(showTrustBanner, 1000);
            return;
        }

        previousFocus = document.activeElement;
        inertBackground = Array.from(document.body.children).filter(function (element) {
            return element !== trustBanner && element !== trustBackdrop && element.tagName !== 'SCRIPT' && !element.inert;
        });
        inertBackground.forEach(function (element) { element.inert = true; });
        trustHero.classList.add('is-takeover-active');
        trustBackdrop.classList.add('is-visible');
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) revealTrustBanner();
        else revealTimer = setTimeout(revealTrustBanner, 425);
    }

    if (trustBanner && trustBackdrop && trustClose && trustHero) {
        var shouldDismiss = false;

        try {
            shouldDismiss = sessionStorage.getItem(sessionKey) === 'true';
        } catch (error) {
            shouldDismiss = false;
        }

        if (!shouldDismiss) {
            startupTimer = setTimeout(showTrustBanner, 1000);
        }

        window.addEventListener('scroll', function () {
            if (heroIsVisible()) return;
            if (trustBackdrop.classList.contains('is-visible')) {
                dismissTrustBanner();
            } else if (startupTimer !== null) {
                clearTimeout(startupTimer);
                startupTimer = null;
                setSessionDismissed();
            }
        }, { passive: true });

        document.addEventListener('keydown', function (event) {
            if (!trustBackdrop.classList.contains('is-visible')) return;
            if (event.key === 'Escape') {
                event.preventDefault();
                dismissTrustBanner();
            } else if (event.key === 'Tab') {
                event.preventDefault();
                if (!trustBanner.inert) trustClose.focus({ preventScroll: true });
            }
        });

        trustBanner.addEventListener('click', dismissTrustBanner);
        trustBackdrop.addEventListener('click', dismissTrustBanner);
    }

    if ('IntersectionObserver' in window) {
        var serviceImageObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('service-image-enabled');
                observer.unobserve(entry.target);
            });
        }, { rootMargin: '1200px 0px' });
        document.querySelectorAll('.service-group-grid .service-overview-card').forEach(function (card) {
            serviceImageObserver.observe(card);
        });
    }

    var protectButtons = Array.prototype.slice.call(document.querySelectorAll('.protect-option'));
    var serviceButtons = Array.prototype.slice.call(document.querySelectorAll('.solution-service'));
    var submit = document.getElementById('solution-submit');
    var count = document.getElementById('solution-count');
    var selection = document.getElementById('solution-selection');
    var note = document.getElementById('recommendation-note');
    var protectedType = '';
    var isEnglish = document.documentElement.lang === 'en';
    var recommendationValue = isEnglish ? 'I need a recommendation' : 'Am nevoie de recomandare';

    if (!submit || !serviceButtons.length) return;

    function selectedServices() {
        return serviceButtons.filter(function (button) {
            return button.classList.contains('is-selected');
        }).map(function (button) {
            return button.dataset.service;
        });
    }

    function updateSummary() {
        var services = selectedServices();
        var canContinue = services.length > 0 || protectedType === recommendationValue;
        count.textContent = services.length ? services.length + (isEnglish ? (services.length === 1 ? ' service selected' : ' services selected') : (services.length === 1 ? ' serviciu selectat' : ' servicii selectate')) : (canContinue ? (isEnglish ? 'Personalised assessment' : 'Evaluare personalizată') : (isEnglish ? 'No services selected' : 'Niciun serviciu selectat'));
        selection.textContent = services.length ? services.join(' · ') : (canContinue ? (isEnglish ? 'The Vigilent team will recommend the appropriate solution.' : 'Echipa Vigilent îți va recomanda soluția potrivită.') : (isEnglish ? 'Choose services or request a recommendation.' : 'Alege serviciile sau solicită o recomandare.'));
        submit.classList.toggle('is-disabled', !canContinue);
        submit.setAttribute('aria-disabled', String(!canContinue));
        submit.tabIndex = canContinue ? 0 : -1;
        var contactPage = isEnglish ? 'contact-en.html' : 'contact.html';
        submit.href = canContinue ? contactPage + '?protect=' + encodeURIComponent(protectedType || (isEnglish ? 'Not specified' : 'Nespecificat')) + '&services=' + encodeURIComponent(services.join('|') || recommendationValue) + '#solicitare' : contactPage + '#solicitare';
    }

    protectButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            protectedType = button.dataset.protect;
            protectButtons.forEach(function (item) { item.classList.toggle('is-active', item === button); });
            serviceButtons.forEach(function (service) {
                var recommended = service.dataset.audiences.split(',').indexOf(protectedType) !== -1;
                service.classList.toggle('is-recommended', recommended);
                service.classList.toggle('is-muted', protectedType !== recommendationValue && !recommended);
            });
            note.textContent = protectedType === recommendationValue ? (isEnglish ? 'No problem — request an assessment and our team will recommend a solution.' : 'Nicio problemă — solicită evaluarea, iar echipa noastră îți va recomanda soluția.') : (isEnglish ? 'Recommended services for “' + protectedType + '” are highlighted. You can select any combination.' : 'Serviciile recomandate pentru „' + protectedType + '” sunt evidențiate. Poți selecta orice combinație.');
            updateSummary();
        });
    });

    serviceButtons.forEach(function (button) {
        button.setAttribute('aria-pressed', 'false');
        button.addEventListener('click', function () {
            button.classList.toggle('is-selected');
            button.setAttribute('aria-pressed', String(button.classList.contains('is-selected')));
            updateSummary();
        });
    });

    updateSummary();
}());
