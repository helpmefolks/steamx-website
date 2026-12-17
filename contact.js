(() => {
  const form = document.querySelector('#contact-form');
  if (!form) return;

  const rolesByAssociation = {
    yes: ['School Management', 'Principal', 'Administration', 'Teacher', 'Student', 'Other'],
    no: ['Parent', 'Guardian', 'Student', 'Educator', 'Other'],
  };
  const interestsByRegion = {
    india: [
      'Composite Skill Lab',
      'Mechatronics / Robotics / AI',
      'Climate & Sustainability',
      'Entrepreneurship',
      'Aerospace / Drone Technology',
      'School Programmes & Partnerships',
      'Workshops & Educational Programmes',
      'Homeschooling',
      'Collaborations',
      'General Enquiry',
    ],
    'north-america': [
      'School Programmes & Partnerships',
      'Workshops & Educational Programmes',
      'School Board Collaborations',
      'Teacher Modules',
      'Self-Directed Student Modules',
      'Homeschooling',
      'General Enquiry',
    ],
    world: [
      'School Programmes & Partnerships',
      'Teacher Modules',
      'Self-Directed Student Modules',
      'Homeschooling',
      'General Enquiry',
    ],
  };

  const nameInput = form.querySelector('#contact-name');
  const emailInput = form.querySelector('#contact-email');
  const phoneInput = form.querySelector('#contact-phone');
  const organisationInput = form.querySelector('#organisation');
  const messageInput = form.querySelector('#contact-message');
  const contactMethodNote = form.querySelector('#contact-method-note');
  const roleValue = form.querySelector('#role-value');
  const interestValue = form.querySelector('#interests-value');
  const organisationField = form.querySelector('#organisation-field');
  const roleField = form.querySelector('#role-field');
  const roleOptions = form.querySelector('#role-options');
  const interestPrompt = form.querySelector('#interest-prompt');
  const interestFieldset = form.querySelector('#interest-fieldset');
  const interestOptions = form.querySelector('#interest-options');

  function showError(id, message, controls) {
    const error = form.querySelector(`#${id}`);
    error.textContent = message;
    error.hidden = false;
    controls.forEach((control) => control.setAttribute('aria-invalid', 'true'));
  }

  function clearError(id, controls) {
    const error = form.querySelector(`#${id}`);
    error.textContent = '';
    error.hidden = true;
    controls.forEach((control) => control.removeAttribute('aria-invalid'));
  }

  function renderRoles(association) {
    roleOptions.replaceChildren();
    roleValue.value = '';
    if (!association) {
      roleField.hidden = true;
      return;
    }

    roleField.hidden = false;
    form.querySelector('#role-legend').textContent =
      association === 'yes' ? 'Your Role' : 'Which describes you best?';
    rolesByAssociation[association].forEach((role) => {
      const label = document.createElement('label');
      label.className = 'choice-chip';
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'role-option';
      input.value = role;
      input.addEventListener('change', () => {
        roleValue.value = input.value.trim();
      });
      const text = document.createElement('span');
      text.textContent = role;
      label.append(input, text);
      roleOptions.append(label);
    });
  }

  function renderInterests(region) {
    interestOptions.replaceChildren();
    interestValue.value = '';
    interestPrompt.hidden = Boolean(region);
    interestFieldset.hidden = !region;
    if (!region) return;

    interestsByRegion[region].forEach((interest, index) => {
      const label = document.createElement('label');
      label.className = 'interest-option';
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.name = 'interest-option';
      input.value = interest;
      input.id = `interest-${region}-${index}`;
      input.addEventListener('change', () => {
        const selected = [...interestOptions.querySelectorAll('input:checked')].map(
          (checkbox) => checkbox.value,
        );
        interestValue.value = JSON.stringify(selected);
        clearError('interests-error', [interestFieldset]);
      });
      const text = document.createElement('span');
      text.textContent = interest;
      label.append(input, text);
      interestOptions.append(label);
    });
  }

  form.querySelectorAll('[name="associatedWithInstitution"]').forEach((input) => {
    input.addEventListener('change', () => {
      const association = input.value;
      organisationField.hidden = association !== 'yes';
      if (association === 'no') organisationInput.value = '';
      renderRoles(association);
    });
  });

  form.querySelectorAll('[name="region"]').forEach((input) => {
    input.addEventListener('change', () => {
      renderInterests(input.value);
      clearError('region-error', form.querySelectorAll('[name="region"]'));
      clearError('interests-error', [interestFieldset]);
    });
  });

  function clearContactMethodError() {
    clearError('email-error', [emailInput]);
    clearError('phone-error', [phoneInput]);
    contactMethodNote.hidden = false;
  }

  emailInput.addEventListener('input', clearContactMethodError);
  phoneInput.addEventListener('input', clearContactMethodError);
  nameInput.addEventListener('input', () => clearError('name-error', [nameInput]));

  form.addEventListener('submit', (event) => {
    clearError('name-error', [nameInput]);
    clearContactMethodError();
    clearError('region-error', form.querySelectorAll('[name="region"]'));
    clearError('interests-error', [interestFieldset]);

    nameInput.value = nameInput.value.trim();
    phoneInput.value = phoneInput.value.trim();
    if (organisationInput) organisationInput.value = organisationInput.value.trim();
    messageInput.value = messageInput.value.trim();

    let firstInvalid = null;
    if (!nameInput.value) {
      showError('name-error', 'Please tell us your name.', [nameInput]);
      firstInvalid = nameInput;
    }

    const hasEmail = emailInput.value.length > 0;
    const hasPhone = phoneInput.value.length > 0;
    if (hasEmail && emailInput.validity.typeMismatch) {
      showError('email-error', 'That email address does not look right.', [emailInput]);
      firstInvalid ||= emailInput;
    } else if (!hasEmail && !hasPhone) {
      showError(
        'email-error',
        'Please provide an email address or phone number.',
        [emailInput, phoneInput],
      );
      firstInvalid ||= emailInput;
    }
    contactMethodNote.hidden =
      (hasEmail && emailInput.validity.typeMismatch) || (!hasEmail && !hasPhone);

    const selectedRegion = form.querySelector('[name="region"]:checked');
    if (!selectedRegion) {
      showError('region-error', 'Please choose where you’re based.', [
        ...form.querySelectorAll('[name="region"]'),
      ]);
      firstInvalid ||= form.querySelector('[name="region"]');
    }

    const selectedInterests = interestOptions.querySelectorAll('input:checked');
    if (selectedInterests.length === 0) {
      showError('interests-error', 'Select at least one interest.', [interestFieldset]);
      firstInvalid ||= interestOptions.querySelector('input') || interestFieldset;
    } else {
      interestValue.value = JSON.stringify(
        [...selectedInterests].map((checkbox) => checkbox.value),
      );
    }

    if (firstInvalid) {
      event.preventDefault();
      firstInvalid.focus();
    }
  });
})();

// Progress ticks and sending state. Purely visual: validation above is unchanged.
(() => {
  const form = document.querySelector('#contact-form');
  if (!form) return;

  const sections = form.querySelectorAll('.form-section');
  const submitButton = form.querySelector('button[type="submit"]');
  const filled = (selector) => Boolean(form.querySelector(selector)?.value.trim());
  const checked = (selector) => Boolean(form.querySelector(`${selector}:checked`));

  const isComplete = [
    () => {
      const email = form.querySelector('#contact-email');
      const emailOk = email.value.trim() !== '' && !email.validity.typeMismatch;
      return filled('#contact-name') && (emailOk || filled('#contact-phone'));
    },
    () => checked('[name="associatedWithInstitution"]'),
    () => checked('[name="region"]'),
    () => checked('#interest-options input'),
    () => filled('#contact-message'),
  ];

  function updateProgress() {
    sections.forEach((section, index) => {
      section.classList.toggle('is-done', Boolean(isComplete[index]?.()));
    });
  }

  form.addEventListener('input', updateProgress);
  form.addEventListener('change', updateProgress);

  // Runs after the validation listener, so a blocked submit is already prevented.
  let sending = false;
  form.addEventListener('submit', (event) => {
    if (event.defaultPrevented || !submitButton) return;
    if (sending) {
      event.preventDefault();
      return;
    }
    sending = true;
    submitButton.classList.add('is-sending');
    submitButton.setAttribute('aria-disabled', 'true');
    form.setAttribute('aria-busy', 'true');
  });

  // Coming back with the Back button restores the page from cache: reset it.
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted || !submitButton) return;
    sending = false;
    submitButton.classList.remove('is-sending');
    submitButton.removeAttribute('aria-disabled');
    form.removeAttribute('aria-busy');
  });

  updateProgress();
})();
