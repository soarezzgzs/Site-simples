document.addEventListener('DOMContentLoaded', function() {

    const nomeInput = document.querySelector('.nome input');
    const emailInput = document.querySelector('.email input');
    const btnLogin = document.querySelector('.btnLogin');

    // Real-time validation for Nome
    nomeInput.addEventListener('input', function() {
        const nomeValue = this.value.trim();
        if (nomeValue.length > 0) {
            nomeInput.style.borderColor = 'green';
        } else {
            nomeInput.style.borderColor = 'red';
        }

        if (nomeValue.contains('@')) {
            nomeInput.style.borderColor = 'red';

        }else {
            nomeInput.style.borderColor = 'green';
        }
    });

    // Real-time validation for Email
    emailInput.addEventListener('input', function() {
        const emailValue = this.value;
        if (emailValue.includes('@')) {
            emailInput.style.borderColor = 'green';
        } else {
            emailInput.style.borderColor = 'red';
        }
    });

    // Submit validation
    btnLogin.addEventListener('click', function() {
        const nomeValue = nomeInput.value.trim();
        const emailValue = emailInput.value;

        if (nomeValue.length === 0) {
            alert('O nome é obrigatório.');
            return;
        }
        if (!emailValue.includes('@')) {
            alert('O e-mail deve conter um "@".');
            return;
        }

        // If valid, redirect
        window.location.href = '../../index.html';
    });

});

