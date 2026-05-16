// Respuestas correctas del formulario
const respuestasCorrectas = {
    pregunta1: "1901",
    pregunta2: "El Altar de Pérgamo",
    pregunta3: "Berlín",
    pregunta4: "Período Helenístico",
    pregunta5: "Isla de los Museos"
};

// Información sobre las preguntas
const informacionPreguntas = {
    pregunta1: "El Museo Pergamo fue fundado en 1901 para albergar la famosa colección del Altar de Pérgamo.",
    pregunta2: "El Altar de Pérgamo es la obra maestra más famosa del museo, una joya del arte helenístico del siglo II a.C.",
    pregunta3: "El Museo Pergamo se encuentra en Berlín, Alemania, específicamente en la Isla de los Museos.",
    pregunta4: "El Altar de Pérgamo pertenece al Período Helenístico, una época de gran desarrollo artístico en la antigua Grecia.",
    pregunta5: "El Museo Pergamo está ubicado en la Isla de los Museos (Museumsinsel), que es Patrimonio de la UNESCO desde 1999."
};

// Función para evaluar el formulario
function evaluarFormulario() {
    // Obtener todas las respuestas
    const respuestas = {
        pregunta1: document.querySelector('input[name="pregunta1"]:checked')?.value,
        pregunta2: document.querySelector('input[name="pregunta2"]:checked')?.value,
        pregunta3: document.querySelector('input[name="pregunta3"]:checked')?.value,
        pregunta4: document.querySelector('input[name="pregunta4"]:checked')?.value,
        pregunta5: document.querySelector('input[name="pregunta5"]:checked')?.value
    };

    // Verificar que todas las preguntas estén respondidas
    const preguntasRespondidas = Object.values(respuestas).every(r => r !== undefined);
    
    if (!preguntasRespondidas) {
        alert("Por favor responde todas las preguntas antes de enviar el formulario.");
        return;
    }

    // Calcular puntuación
    let aciertos = 0;
    let detalleRespuestas = "<ul>";

    for (let i = 1; i <= 5; i++) {
        const pregunta = `pregunta${i}`;
        const esCorrecta = respuestas[pregunta] === respuestasCorrectas[pregunta];
        
        if (esCorrecta) {
            aciertos++;
            detalleRespuestas += `<li><span class="respuesta-correcta">✓ Pregunta ${i}: CORRECTA</span></li>`;
        } else {
            detalleRespuestas += `<li><span class="respuesta-incorrecta">✗ Pregunta ${i}: INCORRECTA</span> - ${informacionPreguntas[pregunta]}</li>`;
        }
    }
    
    detalleRespuestas += "</ul>";

    // Calcular porcentaje y nota
    const porcentaje = (aciertos / 5) * 100;
    const nota = (porcentaje / 100) * 10; // Escala de 0 a 10

    // Mostrar resultado
    mostrarResultado(aciertos, porcentaje, nota.toFixed(1), detalleRespuestas);
}

// Función para mostrar el resultado
function mostrarResultado(aciertos, porcentaje, nota, detalleRespuestas) {
    const resultadoDiv = document.getElementById('resultado');
    const puntuajeP = document.getElementById('puntuaje');
    const detalleP = document.getElementById('respuesta-detallada');

    // Ocultar formulario
    document.getElementById('formulario-evaluacion').style.display = 'none';

    // Preparar mensaje
    let mensaje = `<strong>Preguntas acertadas: ${aciertos} de 5</strong><br>`;
    mensaje += `<strong>Porcentaje: ${porcentaje.toFixed(1)}%</strong><br>`;
    
    let evaluacion = "";
    if (nota >= 9) {
        evaluacion = "Excelente. Demostraste tener un conocimiento excepcional del Museo Pergamo.";
    } else if (nota >= 7.5) {
        evaluacion = "Muy bien. Tienes un buen conocimiento del museo y sus colecciones.";
    } else if (nota >= 6) {
        evaluacion = "Bien. Tienes nociones sobre el museo, pero hay áreas a mejorar.";
    } else if (nota >= 5) {
        evaluacion = "Necesitas reforzar tus conocimientos sobre el Museo Pergamo.";
    } else {
        evaluacion = "Recomendamos revisar la información del museo antes de reintentar.";
    }

    puntuajeP.innerHTML = `<strong>Nota Final: ${nota}/10</strong><br>${mensaje}<br><strong class="evaluacion-text">${evaluacion}</strong>`;
    detalleP.innerHTML = detalleRespuestas;

    // Cambiar color según desempeño
    if (nota >= 7) {
        resultadoDiv.classList.remove('error');
        resultadoDiv.style.borderLeftColor = 'var(--color-success)';
    } else {
        resultadoDiv.classList.add('error');
    }

    // Mostrar resultado
    resultadoDiv.style.display = 'block';

    // Scroll al resultado
    resultadoDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Guardar resultado en localStorage
    guardarResultado({
        fecha: new Date().toLocaleString(),
        aciertos: aciertos,
        porcentaje: porcentaje.toFixed(1),
        nota: nota,
        respuestas: obtenerRespuestasDetalladas()
    });
}

// Función para reiniciar el formulario
function reiniciarFormulario() {
    // Limpiar selección de radio buttons
    const radios = document.querySelectorAll('input[type="radio"]');
    radios.forEach(radio => radio.checked = false);

    // Mostrar formulario nuevamente
    document.getElementById('formulario-evaluacion').style.display = 'block';
    document.getElementById('resultado').style.display = 'none';

    // Scroll al formulario
    document.getElementById('evaluacion').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Función auxiliar para obtener respuestas detalladas
function obtenerRespuestasDetalladas() {
    const respuestas = {};
    for (let i = 1; i <= 5; i++) {
        const pregunta = `pregunta${i}`;
        respuestas[pregunta] = document.querySelector(`input[name="${pregunta}"]:checked`)?.value;
    }
    return respuestas;
}

// Función para guardar resultado en localStorage
function guardarResultado(resultado) {
    // Obtener historial existente
    let historial = JSON.parse(localStorage.getItem('evaluacionesMuseoPergamo')) || [];
    
    // Agregar nuevo resultado
    historial.push(resultado);
    
    // Guardar en localStorage
    localStorage.setItem('evaluacionesMuseoPergamo', JSON.stringify(historial));
    
    console.log('Evaluación guardada:', resultado);
}

// Función para cargar y mostrar historial (opcional)
function mostrarHistorial() {
    const historial = JSON.parse(localStorage.getItem('evaluacionesMuseoPergamo')) || [];
    
    if (historial.length === 0) {
        console.log('No hay evaluaciones anteriores.');
        return;
    }
    
    console.log('Historial de Evaluaciones:');
    console.log(historial);
}

document.addEventListener('DOMContentLoaded', function() {
    const btnEnviar = document.querySelector('.btn-submit');
    if (btnEnviar) {
        btnEnviar.addEventListener('click', evaluarFormulario);
    }

    const btnReiniciar = document.querySelector('.btn-reset');
    if (btnReiniciar) {
        btnReiniciar.addEventListener('click', reiniciarFormulario);
    }
});

// Event listeners para navegación suave
document.querySelectorAll('.nav-menu a').forEach(enlace => {
    enlace.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const elemento = document.querySelector(href);
            if (elemento) {
                elemento.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Función para validar que solo se seleccione una opción por pregunta
document.querySelectorAll('input[type="radio"]').forEach(radio => {
    radio.addEventListener('change', function() {
        // Auto-deseleccionar otras opciones de la misma pregunta (esto ya lo hace HTML por default)
        console.log(`Pregunta: ${this.name}, Respuesta: ${this.value}`);
    });
});

// Mostrar mensaje de bienvenida en consola
console.log('¡Bienvenido al Museo Pergamo!');
console.log('Este sitio web educativo te permite:');
console.log('1. Aprender sobre el Museo Pergamo en Berlín');
console.log('2. Explorar sus colecciones principales');
console.log('3. Evaluar tu conocimiento con el formulario');
console.log('4. Ver tu historial de evaluaciones en localStorage');

// Cargar historial al iniciar (si existe)
window.addEventListener('load', function() {
    const historial = JSON.parse(localStorage.getItem('evaluacionesMuseoPergamo')) || [];
    if (historial.length > 0) {
        console.log(`Tienes ${historial.length} evaluación(es) anterior(es).`);
    }
});
