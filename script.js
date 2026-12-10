document.addEventListener('DOMContentLoaded', () => {
  const welcomeScreen = document.getElementById('welcome-screen');
  const formScreen = document.getElementById('form-screen');
  const goalScreen = document.getElementById('goal-screen');
  const successionScreen = document.getElementById('succession-screen');

  const dreamCards = document.querySelectorAll('.option-card');

  const backButton = document.getElementById('back-button');
  const selectedDreamBadge = document.getElementById('selected-dream-badge');
  const futureForm = document.getElementById('future-form');
  const ageInput = document.getElementById('age');
  const contributionInput = document.getElementById('contribution');
  const desiredIncomeInput = document.getElementById('desired-income');

  const backButton3 = document.getElementById('back-button-3');
  const selectedDreamBadge3 = document.getElementById('selected-dream-badge-3');
  const goalForm = document.getElementById('goal-form');
  const segmentButtons = document.querySelectorAll('.segment-btn');

  const backButton4 = document.getElementById('back-button-4');
  const selectedDreamBadge4 = document.getElementById('selected-dream-badge-4');

  const infoButton = document.getElementById('info-button');
  const infoTooltip = document.getElementById('info-tooltip');

  let selectedDream = '';

  function resetFutureForm() {
    futureForm.reset();
    [ageInput, contributionInput, desiredIncomeInput].forEach((input) => {
      clearError(input);
    });
    infoTooltip.classList.remove('visible');
  }

  function resetGoalForm() {
    goalForm.reset();
    segmentButtons.forEach((button) => {
      button.classList.toggle('active', button.dataset.type === 'rendimento');
    });
  }

  function goToScreen(targetScreen) {
    welcomeScreen.hidden = targetScreen !== 'welcome';
    formScreen.hidden = targetScreen !== 'form';
    goalScreen.hidden = targetScreen !== 'goal';
    successionScreen.hidden = targetScreen !== 'succession';

    if (targetScreen === 'form') {
      ageInput.focus();
    } else if (targetScreen === 'welcome') {
      resetFutureForm();
      resetGoalForm();
      selectedDream = '';
      selectedDreamBadge.textContent = '';
      selectedDreamBadge3.textContent = '';
      selectedDreamBadge4.textContent = '';
    }
  }

  dreamCards.forEach((card) => {
    card.addEventListener('click', () => {
      dreamCards.forEach((c) => {
        c.classList.remove('selected');
        c.setAttribute('aria-pressed', 'false');
      });

      resetFutureForm();
      card.classList.add('selected');
      card.setAttribute('aria-pressed', 'true');

      selectedDream = card.dataset.dream || '';
      selectedDreamBadge.textContent = selectedDream;
      selectedDreamBadge3.textContent = selectedDream;
      selectedDreamBadge4.textContent = selectedDream;

      setTimeout(() => {
        card.classList.remove('selected');
        card.setAttribute('aria-pressed', 'false');
        card.blur();
        goToScreen('form');
      }, 160);
    });
  });

  backButton.addEventListener('click', () => goToScreen('welcome'));
  backButton3.addEventListener('click', () => {
    resetGoalForm();
    goToScreen('form');
  });
  backButton4.addEventListener('click', () => goToScreen('goal'));

  infoButton.addEventListener('click', (e) => {
    e.stopPropagation();
    infoTooltip.classList.toggle('visible');
  });

  document.addEventListener('click', (e) => {
    if (!infoButton.contains(e.target) && !infoTooltip.contains(e.target)) {
      infoTooltip.classList.remove('visible');
    }
  });

  desiredIncomeInput.addEventListener('input', (e) => {
    const digits = e.target.value.replace(/\D/g, '');
    if (!digits) {
      e.target.value = '';
      return;
    }
    const numericValue = Number(digits) / 100;
    e.target.value = numericValue.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  });

  function setError(input, message) {
    const group = input.closest('.form-group');
    const errorEl = group.querySelector('.error-message');
    group.classList.add('has-error');
    errorEl.textContent = message;
  }

  function clearError(input) {
    const group = input.closest('.form-group');
    const errorEl = group.querySelector('.error-message');
    group.classList.remove('has-error');
    errorEl.textContent = '';
  }

  [ageInput, contributionInput, desiredIncomeInput].forEach((input) => {
    input.addEventListener('input', () => clearError(input));
  });

  futureForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    const age = Number(ageInput.value);
    const contribution = contributionInput.value === '' ? NaN : Number(contributionInput.value);
    const incomeDigits = desiredIncomeInput.value.replace(/\D/g, '');
    const desiredIncome = incomeDigits ? Number(incomeDigits) / 100 : 0;

    if (!age || age < 18 || age > 120) {
      setError(ageInput, 'Informe uma idade válida entre 18 e 120 anos.');
      isValid = false;
    }

    if (Number.isNaN(contribution) || contribution < 0 || contribution >= age) {
      setError(contributionInput, 'Informe um tempo válido (menor que sua idade).');
      isValid = false;
    }

    if (desiredIncome <= 0) {
      setError(desiredIncomeInput, 'Informe o valor mensal desejado.');
      isValid = false;
    }

    if (!isValid) return;

    const payload = {
      objetivo: selectedDream,
      idade: age,
      tempoContribuicao: contribution,
      rendaDesejada: desiredIncome
    };

    console.log('Dados coletados:', payload);
    goToScreen('goal');
  });

  segmentButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      segmentButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  goalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    goToScreen('succession');
  });
});