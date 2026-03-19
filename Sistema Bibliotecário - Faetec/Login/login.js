    // Elementos do DOM
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const togglePasswordBtn = document.getElementById('togglePassword');
    const errorAlert = document.getElementById('errorAlert');
    const successAlert = document.getElementById('successAlert');
    const errorMessage = document.getElementById('errorMessage');
    const successMessage = document.getElementById('successMessage');
    const loginBtn = document.querySelector('.btn-login');

    // Controla o timeout do alerta
    let alertTimeout = null;

    // Função para mostrar/ocultar senha
    togglePasswordBtn.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        const icon = togglePasswordBtn.querySelector('i');
        icon.classList.toggle('bi-eye-fill');
        icon.classList.toggle('bi-eye-slash-fill');
    });
    
    // Função para mostrar alerta de erro com shake
    function showError(message) {
        if (alertTimeout) clearTimeout(alertTimeout);

        successAlert.classList.add('d-none');
        
        errorMessage.textContent = message;
        errorAlert.classList.remove('d-none');
        errorAlert.classList.add('show');
        errorAlert.classList.add('shake');

        // Remove shake após animação
        setTimeout(() => {
            errorAlert.classList.remove('shake');
        }, 500);

        alertTimeout = setTimeout(() => {
            errorAlert.classList.remove('show');
            errorAlert.classList.add('d-none');
            alertTimeout = null;
        }, 5000); // 5 segundos
    }
    
    // Função para mostrar alerta de sucesso com pulse
    function showSuccess(message) {
        if (alertTimeout) clearTimeout(alertTimeout);

        errorAlert.classList.add('d-none');
        
        successMessage.textContent = message;
        successAlert.classList.remove('d-none');
        successAlert.classList.add('show');

        alertTimeout = setTimeout(() => {
            successAlert.classList.remove('show');
            successAlert.classList.add('d-none');
            alertTimeout = null;
        }, 5000); // 5 segundos
    }
    
    // Validação em tempo real
    emailInput.addEventListener('blur', function() {
        if (this.value && !isValidEmail(this.value)) {
            this.classList.add('is-invalid');
        } else {
            this.classList.remove('is-invalid');
        }
    });
    
    passwordInput.addEventListener('input', function() {
        if (this.value.length > 0) {
            this.classList.remove('is-invalid');
        }
    });
    
    // Função para validar email
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Submissão do formulário
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;

        // Validar email
        if (!isValidEmail(emailInput.value)) {
            emailInput.classList.add('is-invalid');
            showError('Por favor, insira um email válido.');
            isValid = false;
        } else {
            emailInput.classList.remove('is-invalid');
        }
        
        // Validar senha
        if (passwordInput.value.length < 6) {
            passwordInput.classList.add('is-invalid');
            showError('A senha deve ter no mínimo 6 caracteres.');
            isValid = false;
        } else {
            passwordInput.classList.remove('is-invalid');
        }

        if (!isValid) return;

        // Simular envio
        loginBtn.classList.add('loading');

        setTimeout(() => {
            loginBtn.classList.remove('loading');

            const email = emailInput.value.trim().toLowerCase();
            const senha = passwordInput.value.trim();

            // Simular autenticação básica
           if (email === 'usuario@faetec.com' && senha.length >= 6) {
    showSuccess('Login realizado como Usuário! Redirecionando...');
    setTimeout(() => {
        window.location.href = '../03 - usuario/usuario-dashboard.html';
    }, 2000);

} else if (email === 'bibliotecario@faetec.com' && senha.length >= 6) {
    showSuccess('Login realizado como Bibliotecário! Redirecionando...');
    setTimeout(() => {
        window.location.href = '../02 - bibliotecario/bibliotecario-dashboard.html';
    }, 2000);

} else if (email === 'admin@faetec.com' && senha.length >= 6) {
    showSuccess('Login realizado como Administrador! Redirecionando...');
    setTimeout(() => {
        window.location.href = '../01 - admin/admin-dashboard.html';
    }, 2000);
}

            else {
                showError('Email ou senha inválidos. Tente novamente.');
                return;
            }

            // Salvar email se "Lembrar-me" estiver marcado
            if (document.getElementById('rememberMe').checked) {
                localStorage.setItem('savedEmail', email);
            } else {
                localStorage.removeItem('savedEmail');
            }
        }, 1500);

    });
    
    // Carregar email salvo
    window.addEventListener('load', function() {
        const savedEmail = localStorage.getItem('savedEmail');
        if (savedEmail) {
            emailInput.value = savedEmail;
            document.getElementById('rememberMe').checked = true;
        }
    });