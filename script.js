document.addEventListener('DOMContentLoaded', () => {

    // 📱 TÚ NÚMERO DE WHATSAPP (Agrega tu código de país sin el signo +)
    // Ejemplo para México (52): "5215512345678"
    const NUMERO_WHATSAPP = "522212008319";

    // 📅 FECHA DE LOS XV AÑOS (Año, Mes - 1, Día, Hora, Minutos)
    // Nota: Los meses en JavaScript van de 0 (Enero) a 11 (Diciembre)
    const fechaEvento = new Date(2026, 10, 15, 19, 0, 0).getTime();

    // 1. ABRIR SOBRE Y CONTROL DE MÚSICA
    const btnAbrir = document.getElementById('btn-abrir');
    const pantallaSobre = document.getElementById('pantalla-sobre');
    const contenido = document.getElementById('invitacion-contenido');
    const musica = document.getElementById('musica');
    const btnMusica = document.getElementById('btn-musica');

    btnAbrir.addEventListener('click', () => {
        // Oculta el sobre deslizando hacia arriba
        pantallaSobre.style.transform = 'translateY(-100%)';
        pantallaSobre.style.opacity = '0';
        
        setTimeout(() => {
            pantallaSobre.style.display = 'none';
            contenido.classList.remove('oculto');
        }, 800);

        // Intenta reproducir música (Política del navegador requiere interacción previa)
        musica.play().catch(e => console.log("El navegador bloqueó el auto-play"));
    });

    // Control manual de Música
    btnMusica.addEventListener('click', () => {
        if (musica.paused) {
            musica.play();
            btnMusica.textContent = '🎵';
        } else {
            musica.pause();
            btnMusica.textContent = '🔇';
        }
    });

    // 2. CUENTA REGRESIVA
    const interval = setInterval(() => {
        const ahora = new Date().getTime();
        const diferencia = fechaEvento - ahora;

        if (diferencia < 0) {
            clearInterval(interval);
            document.getElementById('countdown').innerHTML = "<h3>¡Hoy es el gran día!</h3>";
            return;
        }

        const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
        const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
        const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

        document.getElementById('dias').textContent = dias < 10 ? '0' + dias : dias;
        document.getElementById('horas').textContent = horas < 10 ? '0' + horas : horas;
        document.getElementById('minutos').textContent = minutos < 10 ? '0' + minutos : minutos;
        document.getElementById('segundos').textContent = segundos < 10 ? '0' + segundos : segundos;
    }, 1000);

    // 3. ENVÍO DE CONFIRMACIÓN A WHATSAPP
    const form = document.getElementById('form-confirmacion');
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nombre = document.getElementById('nombre').value;
        const asistencia = document.getElementById('asistencia').value;
        const pases = document.getElementById('pases').value;

        // Estructura del mensaje
        const mensaje = `¡Hola! Soy *${nombre}*.\n\n` +
                        `*Asistencia:* ${asistencia}\n` +
                        `*Pases confirmados:* ${pases}\n\n` +
                        `¡Muchas gracias por la invitación! ✨`;

        // Crear la URL de WhatsApp
        const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;

        // Abrir WhatsApp en una nueva pestaña
        window.open(url, '_blank');
    });
});