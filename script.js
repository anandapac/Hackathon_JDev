document.addEventListener('DOMContentLoaded', () => {
  // Telas
  const welcomeScreen = document.getElementById('welcome-screen');
  const formScreen = document.getElementById('form-screen');

  // Elementos da Tela 1
  const dreamCards = document.querySelectorAll('.option-card');

  // Elementos da Tela 2
  const backButton = document.getElementById('back-button');
  const selectedDreamBadge = document.getElementById('selected-dream-badge');
  const futureForm = document.getElementById('future-form');
  const ageInput = document.getElementById('age');
  const contributionInput = document.getElementById('contribution');
  const desiredIncomeInput = document.getElementById('desired-income');

  // Tooltip de ajuda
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

  // Função para alternar entre telas
  function goToScreen(targetScreen) {
    if (targetScreen === 'form') {
      welcomeScreen.hidden = true;
      formScreen.hidden = false;
      ageInput.focus();
    } else {
      resetFutureForm();
      selectedDream = '';
      selectedDreamBadge.textContent = '';
      formScreen.hidden = true;
      welcomeScreen.hidden = false;
    }
  }

  // Clique nos cards da Tela 1 -> salva escolha, limpa seleção e avança para Tela 2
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

      setTimeout(() => {
        card.classList.remove('selected');
        card.setAttribute('aria-pressed', 'false');
        card.blur();
        goToScreen('form');
      }, 160);
    });
  });

  // Botão Voltar na Tela 2 -> retorna para Tela 1
  backButton.addEventListener('click', () => {
    goToScreen('welcome');
  });

  // Abrir/fechar tooltip do campo de tempo de contribuição
  infoButton.addEventListener('click', (e) => {
    e.stopPropagation();
    infoTooltip.classList.toggle('visible');
  });

  document.addEventListener('click', (e) => {
    if (!infoButton.contains(e.target) && !infoTooltip.contains(e.target)) {
      infoTooltip.classList.remove('visible');
    }
  });

  // Máscara de moeda BRL no campo de renda desejada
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

  // Helpers de validação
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

  // Validação e envio do formulário da Tela 2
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
    alert(
      `Dados salvos!\n\nObjetivo: ${payload.objetivo}\nIdade: ${payload.idade} anos\nContribuição: ${payload.tempoContribuicao} anos\nRenda desejada: ${desiredIncomeInput.value}`
    );
    resetFutureForm();
  });
});