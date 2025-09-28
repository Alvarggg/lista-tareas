// Esperar a que el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    // Obtener referencias a los elementos del DOM
    const caja = document.getElementById('nueva-tarea');
    const tarea = document.getElementById('tarea');
    const lista = document.getElementById('tasks');

    // Verificar que los elementos existen
    if (!caja || !tarea || !lista) {
        console.error('No se pudieron encontrar todos los elementos necesarios');
        return;
    }

    // Funciones para LocalStorage
    function guardarTareas() {
        const tareas = [];
        const items = lista.querySelectorAll('.task-item');
        
        items.forEach(item => {
            const texto = item.querySelector('.task-text').textContent;
            const completada = item.querySelector('.task-checkbox').checked;
            tareas.push({ texto, completada });
        });
        
        localStorage.setItem('lista-tareas', JSON.stringify(tareas));
    }

    function cargarTareas() {
        const tareasGuardadas = localStorage.getItem('lista-tareas');
        if (!tareasGuardadas) return;
        
        try {
            const tareas = JSON.parse(tareasGuardadas);
            tareas.forEach(tareaData => {
                crearElementoTarea(tareaData.texto, tareaData.completada);
            });
        } catch (error) {
            console.error('Error al cargar tareas:', error);
        }
    }

    function crearElementoTarea(texto, completada = false) {
        // Crear el elemento de lista con clases CSS
        const li = document.createElement('li');
        li.className = 'task-item';
        if (completada) {
            li.classList.add('completed');
        }

        // Crear checkbox
        const tick = document.createElement('input');
        tick.type = 'checkbox';
        tick.className = 'task-checkbox';
        tick.checked = completada;
        tick.addEventListener('change', () => {
            li.classList.toggle('completed', tick.checked);
            guardarTareas(); // Guardar cuando cambie el estado
        });

        // Crear span para el texto
        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = texto;

        // Crear botón de eliminar
        const elim = document.createElement('button');
        elim.type = 'button';
        elim.className = 'delete-btn';
        elim.textContent = 'Eliminar';
        elim.addEventListener('click', () => {
            li.remove();
            guardarTareas(); // Guardar cuando se elimine
        });

        // Agregar elementos al li
        li.append(tick, span, elim);
        lista.appendChild(li);
    }

    // Cargar tareas al iniciar la página
    cargarTareas();

    // Event listener para agregar nuevas tareas
    caja.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = tarea.value.trim();
        if (!text) return;

        // Crear nueva tarea
        crearElementoTarea(text, false);
        
        // Guardar en localStorage
        guardarTareas();

        // Limpiar el formulario
        caja.reset();
        
        console.log('Tarea agregada:', text); // Para debugging
    });
});