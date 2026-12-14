document.addEventListener('DOMContentLoaded', () => {

    // =================================
    // AUTOMATIC ACTIVE NAVBAR
    // =================================

    const currentPage =
        window.location.pathname.split('/').pop().toLowerCase() || 'index.html';

    document.querySelectorAll('.nav-links a[data-page]').forEach(link => {

        const page = link.dataset.page.toLowerCase();

        link.classList.remove('active-link');
        link.removeAttribute('aria-current');

        if (page === currentPage) {
            link.classList.add('active-link');
            link.setAttribute('aria-current', 'page');
        }

    });


    // =================================
    // COMMON VALIDATION FUNCTIONS
    // =================================

    const emailPattern =
        /^(?!\.)(?!.*\.\.)[A-Za-z0-9](?:[A-Za-z0-9.]{4,}[A-Za-z0-9])@gmail\.com$/i;

    function clearField(input, error) {
        if (!input) return;

        input.classList.remove(
            'invalid', 'valid', 'weak', 'medium', 'strong'
        );

        input.removeAttribute('aria-invalid');
        input.style.borderColor = '';
        input.style.borderWidth = '';

        if (error) {
            error.textContent = '';
            error.style.display = 'none';
        }
    }

    function showError(input, error, message) {
        if (!input || !error) return false;

        error.textContent = message;
        error.style.display = 'block';

        input.classList.remove('valid');
        input.classList.add('invalid');
        input.setAttribute('aria-invalid', 'true');

        return false;
    }

    function showSuccess(input, error) {
        if (!input) return false;

        input.classList.remove('invalid');
        input.classList.add('valid');
        input.setAttribute('aria-invalid', 'false');

        if (error) {
            error.textContent = '';
            error.style.display = 'none';
        }

        return true;
    }


    // =================================
    // EMAIL VALIDATION
    // =================================

    function validateEmail(input, error) {
        if (!input || !error) return false;

        const email = input.value.trim();

        if (!email) {
            return showError(
                input,
                error,
                'Please enter your Gmail address.'
            );
        }

        if (!emailPattern.test(email)) {
            return showError(
                input,
                error,
                'Please enter a valid Gmail address'
            );
        }

        return showSuccess(input, error);
    }


    // =================================
    // PASSWORD VALIDATION
    // =================================

    function validatePassword(input, error, showRequired = false) {
        if (!input || !error) return false;

        const password = input.value;

        const hasMinimumLength = password.length >= 8;
        const hasUppercase = /[A-Z]/.test(password);
        const hasNumber = /\d/.test(password);
        const hasSpecial = /[^A-Za-z0-9\s]/.test(password);

        const hasNumberOrSpecial = hasNumber || hasSpecial;

        input.classList.remove(
            'weak', 'medium', 'strong', 'invalid', 'valid'
        );

        input.style.borderWidth = '1.5px';

        if (!password) {
            input.style.borderColor = '';

            if (showRequired) {
                return showError(
                    input,
                    error,
                    'Please enter your password.'
                );
            }

            error.textContent = '';
            error.style.display = 'none';

            input.removeAttribute('aria-invalid');

            return false;
        }

        if (
            !hasMinimumLength ||
            !hasUppercase ||
            !hasNumberOrSpecial
        ) {
            input.classList.add('weak');
            input.style.borderColor = '#d62b2b';

            const missingRules = [];

            if (!hasMinimumLength) {
                missingRules.push('at least 8 characters');
            }

            if (!hasUppercase) {
                missingRules.push('one uppercase letter (A-Z)');
            }

            if (!hasNumberOrSpecial) {
                missingRules.push(
                    'one number or one special character'
                );
            }

            error.textContent =
                'Password must contain ' + missingRules.join(', ') + '.';

            error.style.display = 'block';

            input.setAttribute('aria-invalid', 'true');

            return false;
        }

        input.classList.add('strong');
        input.style.borderColor = '#269b62';

        error.textContent = '';
        error.style.display = 'none';

        input.setAttribute('aria-invalid', 'false');

        return true;
    }


    // =================================
    // NAME VALIDATION
    // =================================

    function validateName(input, error) {
        if (!input || !error) return false;

        const name = input.value.trim();

        if (!name) {
            return showError(
                input,
                error,
                'Please enter your full name.'
            );
        }

        if (name.length < 3) {
            return showError(
                input,
                error,
                'Name must contain at least 3 characters.'
            );
        }

        if (!/^[A-Za-z]+(?:[ '\-][A-Za-z]+)*$/.test(name)) {
            return showError(
                input,
                error,
                'Please enter a valid name using letters only.'
            );
        }

        return showSuccess(input, error);
    }


    // =================================
    // OTP FORMAT VALIDATION
    // =================================

    function validateOtp(input, error) {
        if (!input || !error) return false;

        const otp = input.value.trim();

        if (!otp) {
            return showError(
                input,
                error,
                'Please enter your OTP.'
            );
        }

        if (!/^\d{6}$/.test(otp)) {
            return showError(
                input,
                error,
                'Please enter a valid 6-digit OTP.'
            );
        }

        return showSuccess(input, error);
    }


    // =================================
    // PASSWORD SHOW / HIDE
    // =================================

    function setupPasswordToggle(buttonId, inputId) {
        const button = document.getElementById(buttonId);
        const input = document.getElementById(inputId);

        if (!button || !input) return;

        button.addEventListener('click', () => {

            const show = input.type === 'password';

            input.type = show ? 'text' : 'password';

            button.setAttribute(
                'aria-label',
                show ? 'Hide password' : 'Show password'
            );

            button.innerHTML = show
                ? `<svg width="18" height="18" viewBox="0 0 24 24"
                     fill="none" stroke="currentColor" stroke-width="1.8"
                     stroke-linecap="round" stroke-linejoin="round">
                     <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                     <circle cx="12" cy="12" r="3"/>
                   </svg>`
                : `<svg width="18" height="18" viewBox="0 0 24 24"
                     fill="none" stroke="currentColor" stroke-width="1.8"
                     stroke-linecap="round" stroke-linejoin="round">
                     <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20
                     c-7 0-11-8-11-8a18.45 18.45 0 0 1
                     5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4
                     c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16
                     3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                     <line x1="1" y1="1" x2="23" y2="23"/>
                   </svg>`;
        });
    }

    setupPasswordToggle('togglePassword', 'passwordInput');

    setupPasswordToggle(
        'toggleConfirmPassword',
        'confirmPasswordInput'
    );


    // =================================
    // LOGIN PAGE
    // =================================

    const loginForm = document.getElementById('loginForm');

    if (loginForm) {

        const email = document.getElementById('emailInput');
        const password = document.getElementById('passwordInput');

        const emailError = document.getElementById('emailError');
        const passwordError = document.getElementById('passwordError');

        if (email && password) {

            clearField(email, emailError);
            clearField(password, passwordError);

            email.addEventListener('blur', () => {
                validateEmail(email, emailError);
            });

            password.addEventListener('blur', () => {
                validatePassword(password, passwordError, true);
            });

            email.addEventListener('input', () => {
                clearField(email, emailError);
            });

            password.addEventListener('input', () => {
                validatePassword(password, passwordError);
            });

            loginForm.addEventListener('submit', (event) => {
                event.preventDefault();

                const emailValid = validateEmail(email, emailError);

                const passwordValid =
                    validatePassword(password, passwordError, true);

                if (emailValid && passwordValid) {
                    window.location.href = 'index.html';
                } else if (!emailValid) {
                    email.focus();
                } else {
                    password.focus();
                }
            });

        } else if (email && emailError) {

            const otpInput = email;
            const otpError = emailError;

            clearField(otpInput, otpError);

            otpInput.addEventListener('input', () => {
                clearField(otpInput, otpError);
            });

            otpInput.addEventListener('blur', () => {
                validateOtp(otpInput, otpError);
            });

            loginForm.addEventListener('submit', (event) => {
                event.preventDefault();

                if (validateOtp(otpInput, otpError)) {
                    showSuccess(otpInput, otpError);
                } else {
                    otpInput.focus();
                }
            });
        }
    }


    // =================================
    // SIGNUP PAGE
    // =================================

    const signupForm = document.getElementById('signupForm');

    if (signupForm) {

        const fullName = document.getElementById('fullNameInput');
        const email = document.getElementById('emailInput');
        const password = document.getElementById('passwordInput');

        const confirmPassword =
            document.getElementById('confirmPasswordInput');

        const nameError = document.getElementById('fullNameError');
        const emailError = document.getElementById('emailError');
        const passwordError = document.getElementById('passwordError');

        const confirmPasswordError =
            document.getElementById('confirmPasswordError');

        if (
            fullName && email && password && confirmPassword &&
            nameError && emailError && passwordError &&
            confirmPasswordError
        ) {

            clearField(fullName, nameError);
            clearField(email, emailError);
            clearField(password, passwordError);
            clearField(confirmPassword, confirmPasswordError);

            fullName.addEventListener('blur', () => {
                validateName(fullName, nameError);
            });

            email.addEventListener('blur', () => {
                validateEmail(email, emailError);
            });

            password.addEventListener('blur', () => {
                validatePassword(password, passwordError, true);
            });

            confirmPassword.addEventListener('blur', () => {
                validateConfirmPassword();
            });

            fullName.addEventListener('input', () => {
                clearField(fullName, nameError);
            });

            email.addEventListener('input', () => {
                clearField(email, emailError);
            });

            password.addEventListener('input', () => {
                validatePassword(password, passwordError);
                clearField(confirmPassword, confirmPasswordError);
            });

            confirmPassword.addEventListener('input', () => {
                clearField(confirmPassword, confirmPasswordError);
            });

            function validateConfirmPassword() {

                if (!confirmPassword.value) {
                    return showError(
                        confirmPassword,
                        confirmPasswordError,
                        'Please confirm your password.'
                    );
                }

                if (password.value !== confirmPassword.value) {
                    return showError(
                        confirmPassword,
                        confirmPasswordError,
                        'Passwords do not match.'
                    );
                }

                return showSuccess(
                    confirmPassword,
                    confirmPasswordError
                );
            }

            signupForm.addEventListener('submit', (event) => {
                event.preventDefault();

                const nameValid = validateName(fullName, nameError);
                const emailValid = validateEmail(email, emailError);

                const passwordValid =
                    validatePassword(password, passwordError, true);

                const confirmValid = validateConfirmPassword();

                if (
                    nameValid &&
                    emailValid &&
                    passwordValid &&
                    confirmValid
                ) {
                    window.location.href = 'login.html';

                } else if (!nameValid) {
                    fullName.focus();

                } else if (!emailValid) {
                    email.focus();

                } else if (!passwordValid) {
                    password.focus();

                } else {
                    confirmPassword.focus();
                }
            });
        }
    }


    // =================================
    // FORGOT PASSWORD PAGE
    // =================================

    const forgotPasswordForm =
        document.getElementById('forgotPasswordForm');

    if (forgotPasswordForm) {

        const email = document.getElementById('emailInput');
        const emailError = document.getElementById('emailError');

        if (email && emailError) {

            clearField(email, emailError);

            email.addEventListener('blur', () => {
                validateEmail(email, emailError);
            });

            email.addEventListener('input', () => {
                clearField(email, emailError);
            });

            forgotPasswordForm.addEventListener('submit', (event) => {
                event.preventDefault();

                const emailValid = validateEmail(email, emailError);

                if (emailValid) {
                    window.location.href = 'otp.html';
                } else {
                    email.focus();
                }
            });
        }
    }

});