(function () {
    var isEnglish = document.documentElement.lang === 'en';
    var form = document.querySelector('#offer-form');
    var status = document.querySelector('#form-status');
    var submit = document.querySelector('#offer-submit');
    var alternatives = document.querySelector('#offer-alternatives');
    var config = window.VIGILENT_EMAILJS;
    if (!form || !status || !submit || !alternatives) return;
    if (!config || config.enabled === false || !config.publicKey || !config.serviceId || !config.templateId ||
        !window.emailjs || typeof window.emailjs.sendForm !== 'function') return;

    var serviceGroup = form.querySelector('.service-choices');
    var serviceError = form.querySelector('#service-choice-error');
    var submitLabel = submit.querySelector('span');
    var readyLabel = submitLabel.textContent;
    var rateLimitKey = 'vigilent-offer-form-rate-limit';
    var rateLimitMs = 15000;
    var linkOnlySpam = /^(?:(?:https?:\/\/|www\.)\S+\s+){2,}(?:https?:\/\/|www\.)\S+$/i;

    function prefillSelection() {
        var params = new URLSearchParams(window.location.search);
        var services = params.get('services');
        var protectedType = params.get('protect');
        if (!services && !protectedType) return;

        var serviceList = services ? services.split('|').filter(Boolean) : [];
        if (isEnglish) {
            var legacyServiceAliases = {
                'Monitoring and intervention': 'Monitoring 24/7',
                'Fire detection and alarm': 'Fire detection',
                'Vehicle barriers and access': 'Vehicle barriers',
                'I need a recommendation': 'I am not sure — recommend a solution'
            };
            serviceList = serviceList.map(function (service) {
                return legacyServiceAliases[service] || service;
            });
        }
        var unspecified = isEnglish ? 'Not specified' : 'Nespecificat';
        if (protectedType && protectedType !== unspecified) form.elements.object_type.value = protectedType;
        if (serviceList.length) {
            serviceGroup.querySelectorAll('input[type="checkbox"]').forEach(function (choice) {
                choice.checked = serviceList.indexOf(choice.value) !== -1;
            });
        }
    }

    prefillSelection();
    serviceGroup.addEventListener('change', function () {
        if (serviceGroup.querySelector('input:checked')) serviceError.textContent = '';
    });

    function showStatus(message, type) {
        status.textContent = message;
        status.className = 'form-status ' + (type || '');
    }

    function isRateLimited() {
        try {
            var value = window.localStorage.getItem(rateLimitKey);
            if (!value) return false;
            var timestamp = Number(value);
            if (!timestamp || Number.isNaN(timestamp)) return false;
            return Date.now() - timestamp < rateLimitMs;
        } catch (error) {
            return false;
        }
    }

    function rememberSendAttempt() {
        try {
            window.localStorage.setItem(rateLimitKey, String(Date.now()));
        } catch (error) {
            // Ignore storage failures.
        }
    }

    form.addEventListener('submit', async function (event) {
        event.preventDefault();

        var fields = form.elements;
        if (fields.website.value.trim() || submit.disabled) return;
        showStatus('', '');
        if (isRateLimited()) {
            showStatus(isEnglish ? 'You recently tried to send a request. Wait a few seconds before trying again.' : 'Ai încercat recent să trimiți o cerere. Așteaptă câteva secunde și încearcă din nou.', 'error');
            return;
        }

        var serviceChoices = Array.from(serviceGroup.querySelectorAll('input[type="checkbox"]:checked'));
        if (!serviceChoices.length) {
            serviceError.textContent = isEnglish ? 'Select at least one service or the “I am not sure” option.' : 'Selectează cel puțin un serviciu sau opțiunea „Nu sunt sigur”.';
            serviceGroup.querySelector('input[type="checkbox"]').focus();
            return;
        }
        serviceError.textContent = '';
        fields.service.value = serviceChoices.map(function (choice) { return choice.value; }).join(', ');
        var message = fields.message.value.trim();

        if (!fields.phone.value.trim() && !fields.email.value.trim()) {
            showStatus(isEnglish ? 'Enter at least a phone number or an email address.' : 'Completează cel puțin un număr de telefon sau o adresă de email.', 'error');
            fields.phone.focus();
            return;
        }

        if (fields.from_name.value.trim().length < 2) {
            showStatus(isEnglish ? 'Please enter your full name.' : 'Completează numele și prenumele.', 'error');
            fields.from_name.focus();
            return;
        }

        if (message.length < 20) {
            showStatus(isEnglish ? 'Please add a few more details about the location and the security requirements.' : 'Adaugă câteva detalii despre locație și cerințele de securitate.', 'error');
            fields.message.focus();
            return;
        }

        if (!form.reportValidity()) return;

        if (linkOnlySpam.test(message)) {
            showStatus(isEnglish ? 'Add a short description of your request alongside the links.' : 'Adaugă o scurtă descriere a cererii alături de linkuri.', 'error');
            fields.message.focus();
            return;
        }

        var restoreSubmitFocus = document.activeElement === submit;
        submit.disabled = true;
        submitLabel.textContent = isEnglish ? 'SENDING…' : 'SE TRIMITE…';
        showStatus(isEnglish ? 'Your request is being sent.' : 'Cererea este în curs de trimitere.', 'pending');
        rememberSendAttempt();

        try {
            await window.emailjs.sendForm(config.serviceId, config.templateId, form, {
                publicKey: config.publicKey,
                limitRate: { id: 'vigilent-offer-form', throttle: rateLimitMs }
            });
            form.reset();
            alternatives.hidden = true;
            showStatus(isEnglish ? 'Your request was sent. Our team will contact you shortly.' : 'Cererea a fost trimisă. Echipa noastră vă va contacta în curând.', 'success');
        } catch (error) {
            alternatives.hidden = false;
            showStatus(isEnglish ? 'We could not send your request. Try again or contact us by phone or email below.' : 'Cererea nu a putut fi trimisă. Încearcă din nou sau folosește telefonul ori adresa de email de mai jos.', 'error');
        } finally {
            submit.disabled = false;
            submitLabel.textContent = readyLabel;
            if (restoreSubmitFocus && document.activeElement === document.body) submit.focus({ preventScroll: true });
        }
    });

    form.hidden = false;
    alternatives.hidden = true;
}());
