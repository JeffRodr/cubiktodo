/* CUBIKTODO - Logica de inicio de sesion */

function simularLogin(event) {
    event.preventDefault(); // Evita que la página se recargue intentando enviar datos reales

    const email = document.getElementById('email').value;
    const pass = document.getElementById('password').value;
    const btn = document.querySelector('.btn-calc');

    // Base de datos simulada para el prototipo, solo y para prototipo
    const usuariosPermitidos = {
        "jeffrey@cubiktodo.cl": { nombre: "Jeffrey", pass: "1234" },
        "victor@cubiktodo.cl": { nombre: "Victor", pass: "1234" }
    };

    // Validacion
    if (usuariosPermitidos[email] && usuariosPermitidos[email].pass === pass) {
        // Efecto visual de carga
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Conectando...';
        btn.style.opacity = '0.8';

        // Guardado en memoria del pc (ya que solo es para simulacion porfiado)
        localStorage.setItem('cubik_user', usuariosPermitidos[email].nombre);

        // Redireccion al home
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);

    } else {
        // Mensaje de error si se equivocan en los datos
        alert("Credenciales incorrectas");
    }
}