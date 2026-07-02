document.addEventListener('DOMContentLoaded', function() {
    document.querySelector('form').addEventListener('submit', function(event) {
        event.preventDefault();


        var nombre = document.getElementById('nombre').value.trim();
        var correo = document.getElementById('correo').value.trim();
        var mensaje = document.getElementById('mensaje').value.trim();


        var nombreValido = /^[a-zA-Z\s]+$/.test(nombre);
        var correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
        var mensajeValido = mensaje !== '';

        if (nombreValido && correoValido && mensajeValido) {
            sendEmail(correo);
        } else {
            var errorMessage = 'Verifica que los datos ingresados sean correctos:';
            if (!nombreValido) {
                errorMessage += '\n- El nombre solo debe contener letras.';
            }
            if (!correoValido) {
                errorMessage += '\n- El correo electrónico debe tener un formato válido.';
            }
            if (!mensajeValido) {
                errorMessage += '\n- Debes ingresar un mensaje.';
            }
            showNotification(errorMessage, 'warning');
        }
    });


    function sendEmail(correo) {
        var successMessage = 'Tu comentario fue enviado con éxito a nuestro buzón. Agradecemos tus comentarios.';
        showNotification(successMessage, 'success');
    }

    function showNotification(message, color) {
        var notification = document.createElement('div');
        notification.textContent = message;
        notification.classList.add('notification');
        notification.classList.add(color);
        document.body.appendChild(notification);
    
        setTimeout(function() {
            notification.remove();
        }, 5000);
    }
    
        
        var formContainer = document.querySelector('.container');
        formContainer.appendChild(notification);

    }
);
