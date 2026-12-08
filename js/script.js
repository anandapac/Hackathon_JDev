const journeyData = {
    dream: "",
    age: "",
    contribution: "",
    monthlyGoal: "",
    monthlyGoalValue: null
};

const welcomeScreen = document.querySelector("#welcome-screen");
const planningScreen = document.querySelector("#planning-screen");
const startButton = document.querySelector("#start-button");
const backButton = document.querySelector("#back-button");
const dreamCards = [...document.querySelectorAll(".dream-card")];
const selectionError = document.querySelector("#selection-error");
const planningForm = document.querySelector("#planning-form");
const formFeedback = document.querySelector("#form-feedback");

const fields = {
    age: document.querySelector("#age"),
    contribution: document.querySelector("#contribution"),
    monthlyGoal: document.querySelector("#monthly-goal")
};

function showPlanningScreen() {
    welcomeScreen.hidden = true;
    planningScreen.hidden = false;
    fields.age.focus();
}

function showWelcomeScreen() {
    planningScreen.hidden = true;
    welcomeScreen.hidden = false;
    dreamCards.find((card) => card.dataset.choice === journeyData.dream)?.focus();
}

function selectDream(card) {
    journeyData.dream = card.dataset.choice;
    dreamCards.forEach((option) => {
        const selected = option === card;
        option.setAttribute("aria-pressed", String(selected));
    });
    selectionError.textContent = "";
}

function setFieldError(fieldName, message) {
    const field = fields[fieldName];
    const errorId = fieldName.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
    const error = document.querySelector(`#${errorId}-error`);
    field.setAttribute("aria-invalid", String(Boolean(message)));
    error.textContent = message;
}

function parseBrazilianCurrency(value) {
    const normalized = value.trim().replace(/^R\$\s*/i, "").replace(/\s/g, "");
    const brazilianNumber = /^(?:\d{1,3}(?:\.\d{3})+|\d+)(?:,\d{1,2})?$/;

    if (!brazilianNumber.test(normalized)) {
        return null;
    }

    return Number(normalized.replace(/\./g, "").replace(",", "."));
}

function validateForm() {
    const age = Number(fields.age.value);
    const contribution = Number(fields.contribution.value);
    const monthlyGoal = parseBrazilianCurrency(fields.monthlyGoal.value);
    let firstInvalidField = null;

    const errors = {
        age: !fields.age.value
            ? "Informe sua idade."
            : !/^\d+$/.test(fields.age.value) || !Number.isInteger(age) || age < 1 || age > 120
                ? "Informe uma idade válida, entre 1 e 120 anos."
                : "",
        contribution: !fields.contribution.value
            ? "Informe seu tempo de contribuição."
            : !/^\d+$/.test(fields.contribution.value) || !Number.isInteger(contribution) || contribution < 0
                ? "Informe um número inteiro de anos igual ou maior que zero."
                : "",
        monthlyGoal: !fields.monthlyGoal.value.trim()
            ? "Informe quanto gostaria de receber por mês."
            : monthlyGoal === null || monthlyGoal <= 0
                ? "Informe um valor válido, como R$ 5.000,00."
                : ""
    };

    if (!errors.age && !errors.contribution && contribution > age) {
        errors.contribution = "O tempo de contribuição não pode ser maior que sua idade.";
    }

    Object.entries(errors).forEach(([fieldName, message]) => {
        setFieldError(fieldName, message);
        if (message && !firstInvalidField) {
            firstInvalidField = fields[fieldName];
        }
    });

    if (firstInvalidField) {
        firstInvalidField.focus();
        formFeedback.textContent = "Revise os campos indicados para continuar.";
        return false;
    }

    journeyData.age = age;
    journeyData.contribution = contribution;
    journeyData.monthlyGoal = fields.monthlyGoal.value.trim();
    journeyData.monthlyGoalValue = monthlyGoal;
    formFeedback.textContent = "Dados validados e salvos.";
    return true;
}

dreamCards.forEach((card) => {
    card.addEventListener("click", () => selectDream(card));
});

startButton.addEventListener("click", () => {
    if (!journeyData.dream) {
        selectionError.textContent = "Selecione uma opção para continuar.";
        dreamCards[0].focus();
        return;
    }

    fields.age.value = journeyData.age || "";
    fields.contribution.value = journeyData.contribution || "";
    fields.monthlyGoal.value = journeyData.monthlyGoal;
    showPlanningScreen();
});

backButton.addEventListener("click", showWelcomeScreen);

Object.entries(fields).forEach(([fieldName, field]) => {
    field.addEventListener("input", () => {
        journeyData[fieldName] = field.value;
        setFieldError(fieldName, "");
        formFeedback.textContent = "";
    });
});

planningForm.addEventListener("submit", (event) => {
    event.preventDefault();
    validateForm();
});
