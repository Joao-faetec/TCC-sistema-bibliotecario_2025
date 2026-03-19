        // Elementos
        const recoveryForm = document.getElementById('recoveryForm');
        const emailInput = document.getElementById('email');
        const errorAlert = document.getElementById('errorAlert');
        const errorMessage = document.getElementById('errorMessage');
        const recoveryBtn = document.querySelector('.btn-recovery');
        const formSection = document.getElementById('formSection');
        const successSection = document.getElementById('successSection');
        const emailDisplay = document.getElementById('emailDisplay');
        const countdownElement = document.getElementById('countdown');

        // Controla timeout do alerta
        let alertTimeout = null;

        // Validação: apenas Gmail
        function isValidGmail(email) {
            const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
            return gmailRegex.test(email.trim());
        }

        // Função: mostrar erro com shake
        function showError(message) {
            if (alertTimeout) clearTimeout(alertTimeout);

            errorMessage.textContent = message;
            errorAlert.classList.add('show', 'shake');
            errorAlert.style.display = 'flex';

            setTimeout(() => errorAlert.classList.remove('shake'), 500);

            alertTimeout = setTimeout(() => {
                errorAlert.classList.remove('show');
                setTimeout(() => {
                    errorAlert.style.display = 'none';
                    alertTimeout = null;
                }, 300);
            }, 5000);
        }

        // Validação em tempo real
        emailInput.addEventListener('blur', function() {
            if (this.value && !isValidGmail(this.value)) {
                this.classList.add('is-invalid');
            } else {
                this.classList.remove('is-invalid');
            }
        });

        emailInput.addEventListener('input', function() {
            this.classList.remove('is-invalid');
        });

        // Submissão
        recoveryForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = emailInput.value.trim();

            if (!isValidGmail(email)) {
                emailInput.classList.add('is-invalid');
                showError('Por favor, insira um Gmail válido (ex: usuario@gmail.com).');
                return;
            }

            emailInput.classList.remove('is-invalid');
            recoveryBtn.classList.add('loading');

            setTimeout(() => {
                recoveryBtn.classList.remove('loading');
                
                // Mostrar sucesso
                formSection.classList.add('hidden');
                successSection.classList.remove('hidden');
                emailDisplay.textContent = email;

                startCountdown();
            }, 1500);
        });

        // Resetar formulário
        function resetForm() {
            formSection.classList.remove('hidden');
            successSection.classList.add('hidden');
            emailInput.value = '';
            emailInput.classList.remove('is-invalid');
            errorAlert.style.display = 'none';
            errorAlert.classList.remove('show');
        }

        // Contagem regressiva
        function startCountdown() {
            let minutes = 10;
            let seconds = 0;
            const interval = setInterval(() => {
                if (minutes === 0 && seconds === 0) {
                    clearInterval(interval);
                    countdownElement.textContent = 'Link expirado';
                    return;
                }
                if (seconds === 0) {
                    minutes--;
                    seconds = 59;
                } else {
                    seconds--;
                }
                countdownElement.textContent = `${minutes} minuto${minutes !== 1 ? 's' : ''} e ${seconds} segundo${seconds !== 1 ? 's' : ''}`;
            }, 1000);
        }

        // Foco no email ao carregar
        window.addEventListener('load', () => emailInput.focus());