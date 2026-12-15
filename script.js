document.addEventListener('DOMContentLoaded', () => {
  const screens = {
    welcome: document.getElementById('welcome-screen'),
    form: document.getElementById('form-screen'),
    goal: document.getElementById('goal-screen'),
    succession: document.getElementById('succession-screen'),
    results: document.getElementById('results-screen'),
    register: document.getElementById('register-screen'),
    login: document.getElementById('login-screen')
  };

  // Tela 1
  const dreamCards = document.querySelectorAll('.option-card');
  const dreamBadges = document.querySelectorAll('.dream-badge');

  // Tela 2
  const backButton = document.getElementById('back-button');
  const futureForm = document.getElementById('future-form');
  const ageInput = document.getElementById('age');
  const contributionInput = document.getElementById('contribution');
  const desiredIncomeInput = document.getElementById('desired-income');
  const infoButton = document.getElementById('info-button');
  const infoTooltip = document.getElementById('info-tooltip');

  // Tela 3
  const backButton3 = document.getElementById('back-button-3');
  const goalForm = document.getElementById('goal-form');
  const segmentButtons = document.querySelectorAll('.segment-btn');
  const perguntaEl = document.getElementById('pergunta');
  const valorInput = document.getElementById('valor');
  const unidadeEl = document.getElementById('unidade');
  const dicaEl = document.getElementById('dica');

  // Tela 4
  const backButton4 = document.getElementById('back-button-4');
  const recommendationsButton = document.getElementById('recommendations-button');

  // Tela 5 (Resultados)
  const backButton5 = document.getElementById('back-button-5');
  const hireButton = document.getElementById('hire-button');
  const summaryAge = document.getElementById('summary-age');
  const resultsContent = screens.results.querySelector('.results-content');

  // Tela 6 (Cadastro)
  const backButton6 = document.getElementById('back-button-6');
  const registerForm = document.getElementById('register-form');
  const registerInputs = registerForm.querySelectorAll('input[required]');
  const inputSenha = document.getElementById('senha');
  const btnToggleSenha = document.getElementById('btn-toggle-senha');
  const btnVoltarLogin = document.getElementById('btn-voltar-login');
  const registerContent = screens.register.querySelector('.register-content');

  // Tela 7 (Login)
  const backButton7 = document.getElementById('back-button-7');
  const loginForm = document.getElementById('login-form');
  const loginInputs = loginForm.querySelectorAll('input[required]');
  const loginUsuario = document.getElementById('login-usuario');
  const loginSenha = document.getElementById('login-senha');
  const btnToggleSenhaLogin = document.getElementById('btn-toggle-senha-login');
  const btnIrCadastro = document.getElementById('btn-ir-cadastro');
  const loginContent = screens.login.querySelector('.register-content');

  let selectedDream = '';

  function setDreamBadges(text) {
    dreamBadges.forEach((badge) => {
      badge.textContent = text;
    });
  }

  function setError(input, message) {
    const group = input.closest('.form-group');
    const errorEl = group.querySelector('.error-message');
    group.classList.add('has-error');
    if (errorEl) errorEl.textContent = message;
  }

  function clearError(input) {
    const group = input.closest('.form-group');
    const errorEl = group.querySelector('.error-message');
    group.classList.remove('has-error');
    if (errorEl) errorEl.textContent = '';
  }

  function updateGoalMode(type) {
    segmentButtons.forEach((button) => {
      button.classList.toggle('active', button.dataset.type === type);
    });

    if (type === 'valor-total') {
      perguntaEl.textContent = 'Qual valor total você gostaria de acumular?';
      valorInput.value = '250.000,00';
      unidadeEl.textContent = 'R$';
      dicaEl.textContent = 'Ex: R$ 250.000,00 é uma ótima reserva para complementar sua aposentadoria.';
    } else {
      perguntaEl.textContent = 'Quanto você espera que seu dinheiro renda por ano?';
      valorInput.value = '10';
      unidadeEl.textContent = '%';
      dicaEl.textContent = 'Ex: 10% ao ano é um bom rendimento, semelhante ao CDI hoje.';
    }
  }

  function resetFutureForm() {
    futureForm.reset();
    [ageInput, contributionInput, desiredIncomeInput].forEach(clearError);
    infoTooltip.classList.remove('visible');
  }

  function resetGoalForm() {
    goalForm.reset();
    updateGoalMode('rendimento');
  }

  function resetRegisterForm() {
    registerForm.reset();
    registerInputs.forEach(clearError);
    inputSenha.setAttribute('type', 'password');
  }

  function resetLoginForm() {
    loginForm.reset();
    loginInputs.forEach(clearError);
    loginSenha.setAttribute('type', 'password');
  }

  function goToScreen(targetScreen) {
    Object.entries(screens).forEach(([key, section]) => {
      section.hidden = key !== targetScreen;
    });

    if (targetScreen === 'form') {
      ageInput.focus();
    } else if (targetScreen === 'results') {
      if (ageInput.value) {
        summaryAge.textContent = `${ageInput.value} anos`;
      }
      resultsContent.scrollTop = 0;
    } else if (targetScreen === 'register') {
      registerContent.scrollTop = 0;
    } else if (targetScreen === 'login') {
      if (loginContent) loginContent.scrollTop = 0;
      loginUsuario.focus();
    } else if (targetScreen === 'welcome') {
      resetFutureForm();
      resetGoalForm();
      resetRegisterForm();
      resetLoginForm();
      selectedDream = '';
      setDreamBadges('');
    }
  }

  // Navegação: Tela 1 -> Tela 2
  dreamCards.forEach((card) => {
    card.addEventListener('click', () => {
      dreamCards.forEach((c) => {
        c.classList.remove('selected');
        c.setAttribute('aria-pressed', 'false');
      });

      card.classList.add('selected');
      card.setAttribute('aria-pressed', 'true');

      selectedDream = card.dataset.dream || '';
      setDreamBadges(selectedDream);

      setTimeout(() => {
        card.classList.remove('selected');
        card.setAttribute('aria-pressed', 'false');
        card.blur();
        goToScreen('form');
      }, 160);
    });
  });

  // Botões de voltar
  backButton.addEventListener('click', () => goToScreen('welcome'));
  backButton3.addEventListener('click', () => {
    resetGoalForm();
    goToScreen('form');
  });
  backButton4.addEventListener('click', () => goToScreen('goal'));
  backButton5.addEventListener('click', () => goToScreen('succession'));
  backButton6.addEventListener('click', () => goToScreen('results'));
  backButton7.addEventListener('click', () => goToScreen('register'));

  // Navegação: Tela 4 -> Tela 5 -> Tela 6 <-> Tela 7
  recommendationsButton.addEventListener('click', () => goToScreen('results'));
  hireButton.addEventListener('click', () => goToScreen('register'));

  btnVoltarLogin.addEventListener('click', (e) => {
    e.preventDefault();
    goToScreen('login');
  });

  btnIrCadastro.addEventListener('click', (e) => {
    e.preventDefault();
    goToScreen('register');
  });

  // Tooltip da Tela 2
  infoButton.addEventListener('click', (e) => {
    e.stopPropagation();
    infoTooltip.classList.toggle('visible');
  });

  document.addEventListener('click', (e) => {
    if (!infoButton.contains(e.target) && !infoTooltip.contains(e.target)) {
      infoTooltip.classList.remove('visible');
    }
  });

  // Máscara de moeda da Tela 2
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

  [ageInput, contributionInput, desiredIncomeInput].forEach((input) => {
    input.addEventListener('input', () => clearError(input));
  });

  // Envio Tela 2 -> Tela 3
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

    goToScreen('goal');
  });

  // Controle segmentado e envio da Tela 3 -> Tela 4
  segmentButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      updateGoalMode(btn.dataset.type);
    });
  });

  goalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    goToScreen('succession');
  });

  // Alternar visualização da senha na Tela 6 (Cadastro)
  btnToggleSenha.addEventListener('click', () => {
    const tipoAtual = inputSenha.getAttribute('type');
    inputSenha.setAttribute('type', tipoAtual === 'password' ? 'text' : 'password');
  });

  registerInputs.forEach((input) => {
    input.addEventListener('input', () => clearError(input));
  });

  // Validação e envio do formulário de cadastro (Tela 6)
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    registerInputs.forEach((input) => {
      if (!input.value.trim()) {
        setError(input, 'Preencha este campo.');
        isValid = false;
      } else if (input.type === 'email' && !input.checkValidity()) {
        setError(input, 'Informe um email válido.');
        isValid = false;
      }
    });

    if (!isValid) return;

    alert('Cadastro enviado com sucesso!');
  });

  // Alternar visualização da senha na Tela 7 (Login)
  btnToggleSenhaLogin.addEventListener('click', () => {
    const tipoAtual = loginSenha.getAttribute('type');
    loginSenha.setAttribute('type', tipoAtual === 'password' ? 'text' : 'password');
  });

  loginInputs.forEach((input) => {
    input.addEventListener('input', () => clearError(input));
  });

  // Validação e envio do formulário de login (Tela 7)
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    loginInputs.forEach((input) => {
      if (!input.value.trim()) {
        setError(input, 'Preencha este campo.');
        isValid = false;
      }
    });

    if (!isValid) return;

    alert('Login realizado com sucesso!');
  });
});