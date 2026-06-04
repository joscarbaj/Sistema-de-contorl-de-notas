const cuenta = document.getElementById('cuenta');
const nombre = document.getElementById('nombre');
const asignatura = document.getElementById('asignatura');
const parcial1 = document.getElementById('parcial1');
const parcial2 = document.getElementById('parcial2');
const parcial3 = document.getElementById('parcial3');

const btnGuardar = document.getElementById('btnGuardar');
const btnLimpiar = document.getElementById('btnLimpiar');

const buscarNombre = document.getElementById('buscarNombre');

const tablaEstudiantes = document.getElementById('tablaEstudiantes');

const contadorEstudiantes = document.getElementById('contadorEstudiantes');
const contadorAprobados = document.getElementById('contadorAprobados');
const contadorReprobados = document.getElementById('contadorReprobados');
const promedioGeneral = document.getElementById('promedioGeneral');

let estudiantes = [];
let indiceEditar = null;

btnGuardar.addEventListener('click', guardarEstudiante);
btnLimpiar.addEventListener('click', limpiarCampos);
buscarNombre.addEventListener('input', mostrarEstudiantes);

function guardarEstudiante() {
    if (
        cuenta.value.trim() === '' ||
        nombre.value.trim() === '' ||
        asignatura.value.trim() === '' ||
        parcial1.value.trim() === '' ||
        parcial2.value.trim() === '' ||
        parcial3.value.trim() === ''
    ) {
        alert('No se permiten campos vacíos.');
        return;
    }

    const nota1 = Number(parcial1.value);
    const nota2 = Number(parcial2.value);
    const nota3 = Number(parcial3.value);

    if (
        nota1 < 0 || nota1 > 100 ||
        nota2 < 0 || nota2 > 100 ||
        nota3 < 0 || nota3 > 100
    ) {
        alert('Las notas deben estar entre 0 y 100.');
        return;
    }

    const promedio = calcularPromedio(nota1, nota2, nota3);
    const estado = obtenerEstado(promedio);

    const estudiante = {
        cuenta: cuenta.value.trim(),
        nombre: nombre.value.trim(),
        asignatura: asignatura.value.trim(),
        parcial1: nota1,
        parcial2: nota2,
        parcial3: nota3,
        promedio: promedio,
        estado: estado
    };

    if (indiceEditar === null) {
        estudiantes.push(estudiante);
        alert('Registro agregado correctamente.');
    } else {
        estudiantes[indiceEditar] = estudiante;
        indiceEditar = null;
        btnGuardar.textContent = 'Guardar registro';
        alert('Registro actualizado correctamente.');
    }

    mostrarEstudiantes();
    limpiarCampos();
}

function calcularPromedio(n1, n2, n3) {
    return (n1 + n2 + n3) / 3;
}

function obtenerEstado(promedio) {
    if (promedio >= 70) {
        return 'Aprobado';
    } else {
        return 'Reprobado';
    }
}

function mostrarEstudiantes() {
    tablaEstudiantes.innerHTML = '';

    const textoBusqueda = buscarNombre.value.toLowerCase();

    const estudiantesFiltrados = estudiantes.filter(estudiante =>
        estudiante.nombre.toLowerCase().includes(textoBusqueda)
    );

    estudiantesFiltrados.forEach((estudiante) => {
        const indexReal = estudiantes.indexOf(estudiante);

        const claseEstado = estudiante.estado === 'Aprobado'
            ? 'estado-aprobado'
            : 'estado-reprobado';

        tablaEstudiantes.innerHTML += `
            <tr>
                <td>${estudiante.cuenta}</td>
                <td>${estudiante.nombre}</td>
                <td>${estudiante.asignatura}</td>
                <td>${estudiante.parcial1}</td>
                <td>${estudiante.parcial2}</td>
                <td>${estudiante.parcial3}</td>
                <td>${estudiante.promedio.toFixed(2)}</td>
                <td class="${claseEstado}">${estudiante.estado}</td>
                <td>
                    <button class="btn-editar" onclick="editarEstudiante(${indexReal})">Editar</button>
                    <button class="btn-eliminar" onclick="eliminarEstudiante(${indexReal})">Eliminar</button>
                </td>
            </tr>
        `;
    });

    actualizarResumen();
}

function editarEstudiante(index) {
    const estudiante = estudiantes[index];

    cuenta.value = estudiante.cuenta;
    nombre.value = estudiante.nombre;
    asignatura.value = estudiante.asignatura;
    parcial1.value = estudiante.parcial1;
    parcial2.value = estudiante.parcial2;
    parcial3.value = estudiante.parcial3;

    indiceEditar = index;
    btnGuardar.textContent = 'Actualizar registro';
}

function eliminarEstudiante(index) {
    const confirmar = confirm('¿Desea eliminar este registro?');

    if (confirmar) {
        estudiantes.splice(index, 1);
        mostrarEstudiantes();
        limpiarCampos();
        alert('Registro eliminado correctamente.');
    }
}

function limpiarCampos() {
    cuenta.value = '';
    nombre.value = '';
    asignatura.value = '';
    parcial1.value = '';
    parcial2.value = '';
    parcial3.value = '';

    indiceEditar = null;
    btnGuardar.textContent = 'Guardar registro';
}

function actualizarResumen() {
    const totalEstudiantes = estudiantes.length;
    let aprobados = 0;
    let reprobados = 0;
    let sumaPromedios = 0;

    estudiantes.forEach(estudiante => {
        sumaPromedios += estudiante.promedio;

        if (estudiante.estado === 'Aprobado') {
            aprobados++;
        } else {
            reprobados++;
        }
    });

    let promedioClase = 0;

    if (totalEstudiantes > 0) {
        promedioClase = sumaPromedios / totalEstudiantes;
    }

    contadorEstudiantes.textContent = totalEstudiantes;
    contadorAprobados.textContent = aprobados;
    contadorReprobados.textContent = reprobados;
    promedioGeneral.textContent = promedioClase.toFixed(2);
}