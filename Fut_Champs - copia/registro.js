document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('registrationForm').addEventListener('submit', function(event) {
        event.preventDefault();
        
        var name = document.getElementById('name').value.trim();
        var user = document.getElementById('user').value.trim();
        var password = document.getElementById('password').value.trim();

        var nameValid = /^[a-zA-ZÁáÉéÍíÓóÚúÜü\s]+$/.test(name);
        var userValid = /^(?=.*[a-zA-Z]{3,})(?=.*\d{2,}).{4,}$/.test(user);
        var passwordValid = /^(?=.*[a-zA-Z]{3,})(?=.*\d{3,}).{6,}$/.test(password);

        if (nameValid && userValid && passwordValid) {
            window.location.href = 'Proyecto.html';
        } else {
            var errorMessage = 'Verifica que los datos ingresados sean los correctos:';
            if (!nameValid) {
                errorMessage += '\n- El nombre solo puede contener letras, espacios y acentos.';
            }
            if (!userValid) {
                errorMessage += '\n- El usuario debe tener al menos 4 letras y 2 números.';
            }
            if (!passwordValid) {
                errorMessage += '\n- La contraseña debe tener al menos 3 letras y 3 números.';
            }
            showNotification(errorMessage, 'red');
        }
    });

    function showNotification(message, color) {
        var notification = document.createElement('div');
        notification.textContent = message;
        notification.style.backgroundColor = color;
        notification.classList.add('notification');
        
        var formContainer = document.querySelector('.form__container');
        formContainer.appendChild(notification);

        setTimeout(function() {
            notification.remove();
        }, 5000);
    }
});
