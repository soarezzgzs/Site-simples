document.addEventListener('DOMContentLoaded', function() {
    const btnLogin = document.querySelector('.btnLogin');
    const emailInput = document.querySelector('.email input');
    const senhaInput = document.querySelector('.senha input');

    emailInput.addEventListener('input', function() {
        const emailValue = this.value;
        if (emailValue.includes('@')) {
            emailInput.style.borderColor = 'green';
        } else {
            emailInput.style.borderColor = 'red';
        }
    });

    senhaInput.addEventListener('input', function(){
        const senhaValue = this.value;
        if(senhaValue == 0){
            senhaInput.style.borderColor = 'red'
        } else {
            senhaInput.style.borderColor = 'green'

        }
    })

    // Submit validation
    btnLogin.addEventListener('click', function() {
        const emailValue = emailInput.value;
        const senhaValue = senhaInput.value;


        if (emailValue.length === 0) {
            alert('O e-mail é obrigatório.');
            return;
        }
        if (!emailValue.includes('@')) {
            alert('O e-mail deve conter um "@".');
            return;
        }
        if (senhaValue == 0){
            alert('A senha é obrigatória.');
            return;
        }

        // If valid, redirect
        window.location.href = './pages/home/home.html';

    });

    const btnCriarConta = document.querySelector('.btnCriarConta');
    btnCriarConta.addEventListener('click', function() {
        window.location.href = './criarConta.html';
    });
    
})