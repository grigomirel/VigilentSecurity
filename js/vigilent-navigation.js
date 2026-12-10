(function () {
    var isEnglish = document.documentElement.lang === 'en';
    var nativeServiceContent = document.body.getAttribute('data-service-content') === 'native';
    var romanianHome = window.location.protocol === 'file:' ? 'index.html' : './';
    // Relative site-root links work on GitHub Pages and on the custom domain,
    // but under file:// a directory URL does not reliably load index.html.
    if (window.location.protocol === 'file:') {
        document.querySelectorAll('a[href="/"],a[href="./"]').forEach(function (link) {
            link.setAttribute('href', 'index.html');
        });
    }
    var actions = document.querySelector('.vs-actions');
    var romanianAlternate = document.querySelector('link[rel="alternate"][hreflang="ro"]');
    var englishAlternate = document.querySelector('link[rel="alternate"][hreflang="en"]');
    if (actions && romanianAlternate && englishAlternate) {
        // Keep links relative to the current deployment, including GitHub Pages' project folder.
        var romanianPage = new URL(romanianAlternate.href).pathname.split('/').pop() || romanianHome;
        var englishPage = new URL(englishAlternate.href).pathname.split('/').pop();
        var language = document.createElement('div');
        language.className = 'vs-language';
        language.innerHTML = '<button class="vs-language-toggle" type="button" aria-expanded="false" aria-controls="vs-language-menu" aria-label="' + (isEnglish ? 'Select language' : 'Selectează limba') + '"><img src="images/Flags/' + (isEnglish ? 'united-kingdom.svg' : 'romania.svg') + '" alt="" width="22" height="15"><span>' + (isEnglish ? 'EN' : 'RO') + '</span><i aria-hidden="true"></i></button>'
            + '<div class="vs-language-menu" id="vs-language-menu" inert><a href="' + romanianPage + '" lang="ro" hreflang="ro"><img src="images/Flags/romania.svg" alt="" width="22" height="15">Română</a><a href="' + englishPage + '" lang="en" hreflang="en"><img src="images/Flags/united-kingdom.svg" alt="" width="22" height="15">English</a></div>';
        actions.insertBefore(language, actions.firstChild);
        var languageToggle = language.querySelector('.vs-language-toggle');
        var languageMenu = language.querySelector('.vs-language-menu');
        languageMenu.querySelector('[lang="' + document.documentElement.lang + '"]').setAttribute('aria-current', 'page');
        function setLanguageOpen(open) {
            language.classList.toggle('open', open);
            languageMenu.inert = !open;
            languageToggle.setAttribute('aria-expanded', String(open));
        }
        languageToggle.addEventListener('click', function () {
            setLanguageOpen(!language.classList.contains('open'));
        });
        language.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && language.classList.contains('open')) {
                event.stopPropagation();
                setLanguageOpen(false);
                languageToggle.focus();
            }
        });
        document.addEventListener('click', function (event) {
            if (!language.contains(event.target)) setLanguageOpen(false);
        });
    }

    // Service pages focus the hero on the selected service; company-wide figures
    // remain on the homepage where they add context without repeating here.
    if (document.querySelector('.service-hero')) {
        document.querySelectorAll('.service-hero .hero-facts').forEach(function (facts) {
            facts.remove();
        });
    }

    var hero = document.querySelector('.service-hero');
    var serviceCta = document.querySelector('.service-cta');
    var accentByHero = {
        'hero-monitorizare': '#35d4e5',
        'hero-alarma': '#f5c638',
        'hero-acces': '#79df9b',
        'hero-incendiu': '#ff7248',
        'hero-bariere': '#ffad21',
        'hero-interventie': '#68aefe',
        'hero-paza': '#55c7ef'
    };
    var isServicePage = hero && Object.keys(accentByHero).some(function (heroClass) {
        return hero.classList.contains(heroClass);
    });

    if (isServicePage) {
        document.body.classList.add('service-detail-page');
        if (hero.classList.contains('hero-paza')) document.body.classList.add('guarding-service-page');
        if (/\/paza-umana(?:-en)?\.html$/.test(window.location.pathname)) {
            var guardingOverview = document.querySelector('.division-service-list');
            if (guardingOverview) guardingOverview.remove();
        }
        document.querySelectorAll('.process, .project-showcase').forEach(function (section) {
            section.remove();
        });

        var intro = document.querySelector('.service-intro');
        if (intro) {
            var introLabel = intro.querySelector('.section-label');
            var genericHeading = intro.querySelector('h2');
            if (introLabel && !nativeServiceContent) introLabel.textContent = isEnglish ? 'What the service includes' : 'Ce include serviciul';
            if (genericHeading) genericHeading.remove();

            var pageName = (window.location.pathname.split('/').pop() || '').replace('-en.html', '.html');
            var evidenceByPage = {
                'monitorizare.html': [
                    ['images/Vigilent/projects/cctv-installation-detail.jpg', 1600, 1200, isEnglish ? 'Video camera installed at a monitored site' : 'Cameră video instalată la obiectiv'],
                    ['images/Vigilent/projects/cctv-night-capture.jpg', 1600, 1600, isEnglish ? 'Example of night-time video verification' : 'Exemplu de verificare video pe timp de noapte']
                ],
                'sisteme-de-alarma.html': [
                    ['images/Vigilent/projects/intervention-uniform.webp', 2000, 1331, isEnglish ? 'Vigilent Security Tehnic intervention uniform' : 'Uniforma de intervenție Vigilent Security Tehnic'],
                    ['images/Vigilent/projects/cctv-installation-wide.jpg', 1600, 1200, isEnglish ? 'Surveillance cameras installed at a client site' : 'Camere de supraveghere instalate la obiectiv']
                ],
                'bariere.html': [
                    ['images/Vigilent/projects/barrier-test-arrival.webp', 1080, 1440, isEnglish ? 'Entering with the barrier raised.' : 'Intrare cu bariera ridicată.'],
                    ['images/Vigilent/projects/barrier-test-closed.webp', 1080, 1440, isEnglish ? 'The lowered barrier blocks the exit.' : 'Bariera coborâtă blochează ieșirea.'],
                    ['images/Vigilent/projects/barrier-test-exit.webp', 1080, 1440, isEnglish ? 'Leaving with the barrier raised.' : 'Ieșire cu bariera ridicată.']
                ],
                'grupuri-de-interventie.html': [
                    ['images/Vigilent/projects/intervention-team.jpg', 1600, 1064, isEnglish ? 'Vigilent intervention team and fleet' : 'Echipa și flota de intervenție Vigilent'],
                    ['images/Vigilent/projects/intervention-vehicles-road.jpg', 1600, 1064, isEnglish ? 'Intervention vehicles in the field' : 'Vehicule de intervenție în teren']
                ]
            };
            if (evidenceByPage[pageName] && !document.querySelector('.work-evidence')) {
                var evidenceSection = document.createElement('section');
                evidenceSection.className = 'work-evidence';
                if (pageName === 'bariere.html') evidenceSection.classList.add('work-evidence--portrait');
                evidenceSection.innerHTML = '<div class="work-evidence-head"><p class="section-label">' + (isEnglish ? 'Gallery' : 'Galerie') + '</p><h2>' + (isEnglish ? 'Vigilent in the field.' : 'Vigilent &#238;n teren.') + '</h2><p>' + (isEnglish ? 'A selection of images showing Vigilent Security teams at work.' : 'C&#226;teva imagini din activitatea echipelor Vigilent Security.') + '</p></div><div class="work-evidence-grid">' + evidenceByPage[pageName].map(function (photo) {
                    return '<figure><img src="' + photo[0] + '" width="' + photo[1] + '" height="' + photo[2] + '" alt="' + photo[3] + '" loading="lazy"><figcaption>' + photo[3] + '</figcaption></figure>';
                }).join('') + '</div>';
                var equipmentSection = document.querySelector('.equipment');
                if (equipmentSection) equipmentSection.insertAdjacentElement('afterend', evidenceSection);
            }

            var supportsIntervention = !hero.classList.contains('hero-paza') && !hero.classList.contains('hero-interventie');
            if (supportsIntervention && !document.querySelector('.intervention-note')) {
                var interventionNote = document.createElement('aside');
                interventionNote.className = 'intervention-note';
                interventionNote.innerHTML = isEnglish ? '<span aria-hidden="true">24/7</span><div><strong>Intervention teams available</strong><p>When a system connected to the monitoring centre is triggered, a mobile team can be dispatched to verify the situation and apply the established procedures. Availability depends on the contract and operational coverage.</p><a href="grupuri-de-interventie-en.html">Intervention details &#8594;</a></div>' : '<span aria-hidden="true">24/7</span><div><strong>Grupuri de interven&#539;ie disponibile</strong><p>La declan&#537;area unui sistem conectat la dispecerat, un grup mobil de interven&#539;ie poate fi trimis pentru verificarea situa&#539;iei &#537;i aplicarea procedurilor stabilite. Serviciul este disponibil &#238;n func&#539;ie de contract &#537;i de acoperirea opera&#539;ional&#259;.</p><a href="grupuri-de-interventie.html">Detalii despre interven&#539;ie &#8594;</a></div>';
                intro.insertAdjacentElement('afterend', interventionNote);
            }
        }

        if (serviceCta) {
        Object.keys(accentByHero).some(function (heroClass) {
            if (!hero.classList.contains(heroClass)) return false;
            serviceCta.style.setProperty('--service-accent', accentByHero[heroClass]);
            document.body.style.setProperty('--service-accent', accentByHero[heroClass]);
            return true;
        });
        }
    }

    var viewerItems = document.querySelectorAll('.work-evidence img, .certification-document img, a[data-lightbox]');
    if (viewerItems.length) {
        var lightbox = document.createElement('div');
        lightbox.className = 'vs-lightbox';
        lightbox.setAttribute('role', 'dialog');
        lightbox.setAttribute('aria-modal', 'true');
        lightbox.setAttribute('aria-label', isEnglish ? 'Image viewer' : 'Vizualizator imagini');
        lightbox.setAttribute('aria-hidden', 'true');
        lightbox.innerHTML = '<button class="vs-lightbox-close" type="button" aria-label="' + (isEnglish ? 'Close image' : '&#206;nchide imaginea') + '">&times;</button><button class="vs-lightbox-arrow vs-lightbox-prev" type="button" aria-label="' + (isEnglish ? 'Previous image' : 'Imaginea precedent&#259;') + '">&#8249;</button><figure><img alt=""><figcaption></figcaption></figure><button class="vs-lightbox-arrow vs-lightbox-next" type="button" aria-label="' + (isEnglish ? 'Next image' : 'Imaginea urm&#259;toare') + '">&#8250;</button>';
        document.body.appendChild(lightbox);
        var enlargedImage = lightbox.querySelector('img');
        var enlargedCaption = lightbox.querySelector('figcaption');
        var activeImage = 0;
        var previousFocus = null;

        function showFieldImage(index) {
            activeImage = (index + viewerItems.length) % viewerItems.length;
            var item = viewerItems[activeImage];
            var sourceLink = item.closest('a');
            enlargedImage.src = sourceLink ? sourceLink.href : item.src;
            enlargedImage.alt = item.alt || item.textContent.trim();
            var card = item.closest('.certification-document');
            var cardTitle = card && card.querySelector('h3');
            var figure = item.closest('figure');
            var figureCaption = figure && figure.querySelector('figcaption');
            enlargedCaption.textContent = cardTitle ? cardTitle.textContent : (figureCaption ? figureCaption.textContent : enlargedImage.alt);
        }
        function openFieldImage(index, trigger) {
            previousFocus = trigger;
            showFieldImage(index);
            lightbox.classList.add('open');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.classList.add('vs-lightbox-open');
            lightbox.querySelector('.vs-lightbox-close').focus();
        }
        function closeFieldImage() {
            lightbox.classList.remove('open');
            document.body.classList.remove('vs-lightbox-open');
            if (previousFocus) previousFocus.focus({ preventScroll: true });
            lightbox.setAttribute('aria-hidden', 'true');
        }
        viewerItems.forEach(function (item, index) {
            var trigger = item.closest('figure') || item.closest('a');
            if (!trigger) return;
            if (trigger.tagName !== 'A') trigger.tabIndex = 0;
            trigger.setAttribute('role', 'button');
            trigger.setAttribute('aria-haspopup', 'dialog');
            if (item.alt) trigger.setAttribute('aria-label', (isEnglish ? 'Enlarge: ' : 'Mărește: ') + item.alt);
            trigger.addEventListener('click', function (event) {
                if (trigger.href && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) return;
                event.preventDefault();
                openFieldImage(index, trigger);
            });
            trigger.addEventListener('keydown', function (event) {
                if (event.key === ' ' || (event.key === 'Enter' && trigger.tagName !== 'A')) {
                    event.preventDefault();
                    openFieldImage(index, trigger);
                }
            });
        });
        lightbox.querySelector('.vs-lightbox-close').addEventListener('click', closeFieldImage);
        lightbox.querySelector('.vs-lightbox-prev').addEventListener('click', function () { showFieldImage(activeImage - 1); });
        lightbox.querySelector('.vs-lightbox-next').addEventListener('click', function () { showFieldImage(activeImage + 1); });
        lightbox.addEventListener('click', function (event) {
            if (event.target === lightbox || event.target.tagName === 'FIGURE') closeFieldImage();
        });
        document.addEventListener('keydown', function (event) {
            if (!lightbox.classList.contains('open')) return;
            if (event.key === 'Escape') closeFieldImage();
            if (event.key === 'ArrowLeft') showFieldImage(activeImage - 1);
            if (event.key === 'ArrowRight') showFieldImage(activeImage + 1);
            if (event.key === 'Tab') {
                var controls = Array.prototype.slice.call(lightbox.querySelectorAll('button'));
                var firstControl = controls[0];
                var lastControl = controls[controls.length - 1];
                if (event.shiftKey && document.activeElement === firstControl) {
                    event.preventDefault();
                    lastControl.focus();
                } else if (!event.shiftKey && document.activeElement === lastControl) {
                    event.preventDefault();
                    firstControl.focus();
                }
            }
        });
    }

    var siteFooter = document.querySelector('.vs-footer');
    if (siteFooter) {
        siteFooter.innerHTML = isEnglish ? '<div class="vs-footer-compact"><div class="vs-footer-identities"><a href="acasa-en.html" aria-label="Vigilent Technical Security services"><img src="images/Vigilent/vigilent-security-tehnic-logo.png" alt="Vigilent Security Tehnic" width="150" height="179" loading="lazy"></a><span aria-hidden="true"></span><a href="acasa-en.html" aria-label="Vigilent guarding services"><img src="images/Vigilent/vigilent-security-logo.png" alt="Vigilent Security" width="109" height="141" loading="lazy"></a></div><address class="vs-footer-contact-details"><strong>Two specialised companies. Integrated security.</strong><span>76 Adrian Street, Drobeta-Turnu Severin, 220126</span><span><a href="tel:+40252317317">0252 317 317</a><a href="mailto:corespondenta.vigilent@gmail.com">corespondenta.vigilent@gmail.com</a></span></address><nav class="vs-footer-essential" aria-label="Useful links"><a href="https://www.facebook.com/InterventieVigilent" target="_blank" rel="noopener">Facebook ↗</a><a href="contact-en.html">Contact</a><a href="#" class="vs-back-top">Back to top ↑</a></nav></div><div class="vs-footer-legal"><span>&copy; 2026 Vigilent Security. All rights reserved.</span><a href="despre-noi-en.html">About us</a><a href="contact-en.html#legal-information" class="vs-privacy-open">Legal information and privacy policy</a></div>' : '<div class="vs-footer-compact"><div class="vs-footer-identities"><a href="' + romanianHome + '" aria-label="Servicii Vigilent Security Tehnic"><img src="images/Vigilent/vigilent-security-tehnic-logo.png" alt="Vigilent Security Tehnic" width="150" height="179" loading="lazy"></a><span aria-hidden="true"></span><a href="' + romanianHome + '" aria-label="Servicii Vigilent Security Pază"><img src="images/Vigilent/vigilent-security-logo.png" alt="Vigilent Security Pază" width="109" height="141" loading="lazy"></a></div><address class="vs-footer-contact-details"><strong>Două companii specializate. Securitate integrată.</strong><span>Strada Adrian 76, Drobeta-Turnu Severin, 220126</span><span><a href="tel:+40252317317">0252 317 317</a><a href="mailto:corespondenta.vigilent@gmail.com">corespondenta.vigilent@gmail.com</a></span></address><nav class="vs-footer-essential" aria-label="Linkuri utile"><a href="https://www.facebook.com/InterventieVigilent" target="_blank" rel="noopener">Facebook ↗</a><a href="contact.html">Contact</a><a href="#" class="vs-back-top">Înapoi sus ↑</a></nav></div><div class="vs-footer-legal"><span>&copy; 2026 Vigilent Security. Toate drepturile rezervate.</span><a href="despre-noi.html">Despre noi</a><a href="contact.html#informatii-legale" class="vs-privacy-open">Informații legale și politica de confidențialitate</a></div>';
        var backTop = siteFooter.querySelector('.vs-back-top');
        backTop.addEventListener('click', function (event) {
            event.preventDefault();
            var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        });
    }

    var privacyTitle = isEnglish ? 'Legal information and privacy policy' : 'Informații legale și politica de confidențialitate';
    var privacyFallbackId = isEnglish ? 'legal-information' : 'informatii-legale';
    var privacyFallback = document.getElementById(privacyFallbackId);
    // Keep these company records in sync with the static notices on the contact pages.
    var legalCompanies = [
        { name: 'S.C. Vigilent Security S.R.L.', cui: '10294736', register: 'J1998000102251', former: 'J25/102/1998', capital: isEnglish ? 'RON 1,500,000' : '1.500.000 lei' },
        { name: 'S.C. Vigilent Security Tehnic S.R.L.', cui: '30973839', register: 'J2012000487255', former: 'J25/487/2012', capital: isEnglish ? 'RON 200' : '200 lei' }
    ];
    var companyDetails = '<div class="vs-legal-companies">' + legalCompanies.map(function (company) {
        return '<section><h3>' + company.name + '</h3><p>CUI: ' + company.cui
            + '<br>' + (isEnglish ? 'Trade Register number: ' : 'Nr. registrul comerțului: ') + company.register
            + ' (' + (isEnglish ? 'formerly ' : 'anterior ') + company.former + ')'
            + '<br>' + (isEnglish ? 'Registered office: ' : 'Sediu social: ')
            + (isEnglish ? 'Strada Adrian nr. 76A, 220126 Drobeta-Turnu Severin, Mehedinți County, Romania' : 'Strada Adrian nr. 76A, 220126 Drobeta-Turnu Severin, județul Mehedinți, România')
            + '<br>' + (isEnglish ? 'Paid-up share capital (2025 accounts): ' : 'Capital social vărsat (bilanț 2025): ') + company.capital + '</p></section>';
    }).join('') + '</div>';
    var privacyInformation = isEnglish
        ? '<h3>How we use your information</h3><p>When you send a request, Vigilent Security uses the contact details and message you provide only to respond, clarify your requirements and prepare an assessment or quotation.</p><ul><li>The message is transmitted through EmailJS and delivered to our email inbox.</li><li>We do not use form information for marketing or sell it.</li><li>We keep correspondence only while it is useful for handling the request and any resulting contractual or legal obligations.</li><li>You may ask us to access, correct or delete your information.</li></ul><p>For privacy questions, contact <a href="mailto:corespondenta.vigilent@gmail.com">corespondenta.vigilent@gmail.com</a> or <a href="tel:+40252317317">0252 317 317</a>.</p>'
        : '<h3>Cum folosim datele tale</h3><p>Când trimiți o solicitare, Vigilent Security folosește datele de contact și mesajul doar pentru a răspunde, a clarifica cerințele și a pregăti o evaluare sau ofertă.</p><ul><li>Mesajul este transmis prin EmailJS și ajunge în căsuța noastră de email.</li><li>Nu folosim datele formularului pentru marketing și nu le vindem.</li><li>Păstrăm corespondența numai cât este utilă pentru gestionarea solicitării și a eventualelor obligații contractuale sau legale.</li><li>Ne poți cere accesul, corectarea sau ștergerea datelor tale.</li></ul><p>Pentru întrebări despre date, scrie la <a href="mailto:corespondenta.vigilent@gmail.com">corespondenta.vigilent@gmail.com</a> sau sună la <a href="tel:+40252317317">0252 317 317</a>.</p>';
    var privacyContent = privacyFallback ? privacyFallback.querySelector('.vs-legal-content').innerHTML : companyDetails + privacyInformation;
    var privacyDialog = document.createElement('div');
    privacyDialog.className = 'vs-privacy-dialog';
    privacyDialog.id = 'privacy';
    privacyDialog.setAttribute('aria-hidden', 'true');
    privacyDialog.inert = true;
    privacyDialog.innerHTML = '<div class="vs-privacy-backdrop" data-privacy-close></div><section class="vs-privacy-panel" role="dialog" aria-modal="true" aria-labelledby="vs-privacy-title" tabindex="-1"><button class="vs-privacy-close" type="button" data-privacy-close aria-label="' + (isEnglish ? 'Close legal information and privacy policy' : 'Închide informațiile legale și politica de confidențialitate') + '">&times;</button><p class="vs-privacy-kicker">Vigilent Security</p><h2 id="vs-privacy-title">' + privacyTitle + '</h2>' + privacyContent + '</section>';
    document.body.appendChild(privacyDialog);
    var privacyPanel = privacyDialog.querySelector('.vs-privacy-panel');
    var privacyPreviousFocus = null;
    var privacyInertContent = [];

    function openPrivacy(event) {
        if (event) event.preventDefault();
        if (privacyDialog.classList.contains('open')) return;
        privacyPreviousFocus = document.activeElement;
        privacyDialog.inert = false;
        privacyDialog.classList.add('open');
        privacyDialog.setAttribute('aria-hidden', 'false');
        document.body.classList.add('vs-privacy-opened');
        privacyPanel.scrollTop = 0;
        privacyPanel.focus({ preventScroll: true });
        privacyInertContent = Array.prototype.filter.call(document.body.children, function (element) {
            return element !== privacyDialog && !element.inert && !/^(SCRIPT|STYLE)$/.test(element.tagName);
        });
        privacyInertContent.forEach(function (element) { element.inert = true; });
        requestAnimationFrame(function () {
            if (privacyDialog.classList.contains('open') && !privacyPanel.contains(document.activeElement)) {
                privacyPanel.focus({ preventScroll: true });
            }
        });
    }
    function closePrivacy() {
        if (!privacyDialog.classList.contains('open')) return;
        privacyDialog.classList.remove('open');
        privacyDialog.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('vs-privacy-opened');
        privacyInertContent.forEach(function (element) { element.inert = false; });
        privacyInertContent = [];
        privacyDialog.inert = true;
        if (privacyPreviousFocus && privacyPreviousFocus.isConnected) privacyPreviousFocus.focus({ preventScroll: true });
    }
    document.addEventListener('click', function (event) {
        if (event.target.closest('.vs-privacy-open')) openPrivacy(event);
        if (event.target.closest('[data-privacy-close]')) closePrivacy();
    });
    document.addEventListener('keydown', function (event) {
        if (!privacyDialog.classList.contains('open')) return;
        if (event.key === 'Escape') {
            event.preventDefault();
            closePrivacy();
            return;
        }
        if (event.key === 'Tab') {
            var privacyFocusable = privacyPanel.querySelectorAll('a[href],button:not([disabled])');
            var privacyFirst = privacyFocusable[0];
            var privacyLast = privacyFocusable[privacyFocusable.length - 1];
            if (event.shiftKey && (document.activeElement === privacyFirst || document.activeElement === privacyPanel)) {
                event.preventDefault();
                privacyLast.focus();
            } else if (!event.shiftKey && document.activeElement === privacyLast) {
                event.preventDefault();
                privacyFirst.focus();
            }
        }
    });

    // The full notice stays readable on the contact pages if this script is unavailable.
    if (privacyFallback) privacyFallback.hidden = true;
    if (privacyFallback && window.location.hash === '#' + privacyFallbackId) openPrivacy();

    var toggle = document.querySelector('.vs-menu-toggle');
    var menu = document.querySelector('.vs-links');
    var dropdowns = document.querySelectorAll('.vs-dropdown');
    if (!toggle || !menu) return;
    var navigation = toggle.closest('nav');
    var mobileNavigation = window.matchMedia('(max-width: 1100px)');
    var inertPageContent = [];

    // On mobile the action row belongs inside the scrollable menu. Keeping it
    // in normal flow prevents Contact and the language selector from covering
    // service links when the menu or a dropdown grows taller.
    if (actions) {
        var actionsHome = document.createComment('navigation actions');
        actions.parentNode.insertBefore(actionsHome, actions);
    }

    function syncNavigationLayout() {
        if (!mobileNavigation.matches) setMenuOpen(false);
        if (!actions) return;
        if (mobileNavigation.matches) {
            if (actions.parentNode !== menu) menu.insertBefore(actions, menu.firstChild);
        } else if (actions.parentNode === menu && actionsHome.parentNode) {
            actionsHome.parentNode.insertBefore(actions, actionsHome.nextSibling);
        }
    }

    function setMenuOpen(isOpen) {
        if (menu.classList.contains('open') === isOpen) return;
        var focusWasInMenu = menu.contains(document.activeElement);
        menu.classList.toggle('open', isOpen);
        toggle.setAttribute('aria-expanded', String(isOpen));
        toggle.querySelector('.sr-only').textContent = isEnglish
            ? (isOpen ? 'Close menu' : 'Open menu')
            : (isOpen ? 'Închide meniul' : 'Deschide meniul');
        document.body.classList.toggle('vs-menu-open', isOpen);
        if (isOpen) {
            inertPageContent = Array.from(document.querySelectorAll('body > main, body > footer')).filter(function (element) {
                return !element.inert;
            });
            inertPageContent.forEach(function (element) { element.inert = true; });
            toggle.focus({ preventScroll: true });
        } else {
            inertPageContent.forEach(function (element) { element.inert = false; });
            inertPageContent = [];
            if (menu.querySelector('.vs-language.open')) setLanguageOpen(false);
            if (focusWasInMenu) {
                var returnTarget = mobileNavigation.matches ? toggle : navigation.querySelector('.vs-brand');
                returnTarget.focus({ preventScroll: true });
            }
        }
    }

    syncNavigationLayout();
    if (mobileNavigation.addEventListener) mobileNavigation.addEventListener('change', syncNavigationLayout);
    else mobileNavigation.addListener(syncNavigationLayout);

    toggle.addEventListener('click', function () {
        if (mobileNavigation.matches) setMenuOpen(!menu.classList.contains('open'));
    });

    navigation.addEventListener('click', function (event) {
        if (event.target.closest('a') && menu.classList.contains('open')) setMenuOpen(false);
    });

    navigation.addEventListener('keydown', function (event) {
        if (!menu.classList.contains('open')) return;
        if (event.key === 'Escape') {
            event.preventDefault();
            setMenuOpen(false);
            toggle.focus({ preventScroll: true });
        } else if (event.key === 'Tab') {
            var focusable = Array.from(navigation.querySelectorAll('a[href], button:not([disabled])')).filter(function (control) {
                return !control.closest('[inert]') && control.getClientRects().length;
            });
            var first = focusable[0];
            var last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });

    dropdowns.forEach(function (dropdown) {
        var dropdownToggle = dropdown.querySelector('.vs-dropdown-toggle');
        var panel = dropdown.querySelector('.vs-panel');
        panel.inert = true;
        function setDropdown(open) {
            // Close sibling menus only when this dropdown is being opened.
            // Every dropdown owns an outside-click listener; closing an already
            // closed sibling must not also close the dropdown that was clicked.
            if (open) {
                dropdowns.forEach(function (item) {
                    if (item !== dropdown) {
                        item.classList.remove('open');
                        item.querySelector('.vs-dropdown-toggle').setAttribute('aria-expanded', 'false');
                        item.querySelector('.vs-panel').inert = true;
                    }
                });
            }
            dropdown.classList.toggle('open', open);
            dropdownToggle.setAttribute('aria-expanded', String(open));
            panel.inert = !open;
        }

        dropdownToggle.addEventListener('click', function () {
            setDropdown(!dropdown.classList.contains('open'));
        });

        dropdown.addEventListener('mouseenter', function () {
            if (window.innerWidth > 1100) setDropdown(true);
        });

        dropdown.addEventListener('mouseleave', function () {
            if (window.innerWidth > 1100) setDropdown(false);
        });

        document.addEventListener('click', function (event) {
            if (!dropdown.contains(event.target)) setDropdown(false);
        });

        dropdown.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && dropdown.classList.contains('open')) {
                event.stopPropagation();
                setDropdown(false);
                dropdownToggle.focus();
            }
        });
    });
}());
