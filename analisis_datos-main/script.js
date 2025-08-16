// Variables globales
let datosAnalisis = null;
let currentTab = 'scatter';

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    console.log('Aplicación iniciada');
    inicializarAplicacion();
});

// Función principal de inicialización
async function inicializarAplicacion() {
    try {
        // Mostrar estado de carga
        mostrarCarga();
        
        // Cargar datos
        await cargarDatos();
        
        // Configurar eventos
        configurarEventos();
        
        // Renderizar contenido
        renderizarEstadisticas();
        renderizarTabla();
        renderizarGraficos();
        
        // Ocultar carga
        ocultarCarga();
        
    } catch (error) {
        console.error('Error al inicializar la aplicación:', error);
        mostrarError('Error al cargar los datos. Por favor, ejecuta primero el script de Python.');
    }
}

// Función para cargar datos
async function cargarDatos() {
    try {
        // Intentar cargar desde el archivo JSON generado por Python
        const response = await fetch('datos_analisis.json');
        if (response.ok) {
            datosAnalisis = await response.json();
            console.log('Datos cargados desde JSON:', datosAnalisis);
        } else {
            // Si no existe el JSON, crear datos de ejemplo
            throw new Error('Archivo JSON no encontrado');
        }
    } catch (error) {
        console.log('Creando datos de ejemplo...');
        // Crear datos de ejemplo para demostración
        datosAnalisis = crearDatosEjemplo();
    }
}

// Función para crear datos de ejemplo
function crearDatosEjemplo() {
    return {
        estadisticas: {
            total_estudiantes: 14,
            promedio_calificacion: 78.5,
            promedio_horas_estudio: 5.2,
            max_calificacion: 95,
            min_calificacion: 60,
            max_horas: 8,
            min_horas: 2,
            distribucion_genero: {
                "Femenino": 7,
                "Masculino": 7
            }
        },
        datos_tabla: [
            { Nombre: "Alicia", Horas_Estudio: 5, Calificacion: 85, Genero: "Femenino" },
            { Nombre: "Bruno", Horas_Estudio: 3, Calificacion: 70, Genero: "Masculino" },
            { Nombre: "Camila", Horas_Estudio: 8, Calificacion: 95, Genero: "Femenino" },
            { Nombre: "Diego", Horas_Estudio: 6, Calificacion: 88, Genero: "Masculino" },
            { Nombre: "Elena", Horas_Estudio: 2, Calificacion: 60, Genero: "Femenino" },
            { Nombre: "Fernando", Horas_Estudio: 7, Calificacion: 92, Genero: "Masculino" },
            { Nombre: "Gabriela", Horas_Estudio: 4, Calificacion: 75, Genero: "Femenino" },
            { Nombre: "Hector", Horas_Estudio: 5, Calificacion: 80, Genero: "Masculino" },
            { Nombre: "Isabella", Horas_Estudio: 6, Calificacion: 87, Genero: "Femenino" },
            { Nombre: "Javier", Horas_Estudio: 3, Calificacion: 68, Genero: "Masculino" },
            { Nombre: "Karina", Horas_Estudio: 7, Calificacion: 90, Genero: "Femenino" },
            { Nombre: "Luis", Horas_Estudio: 4, Calificacion: 72, Genero: "Masculino" },
            { Nombre: "Mariana", Horas_Estudio: 5, Calificacion: 82, Genero: "Femenino" },
            { Nombre: "Nicolas", Horas_Estudio: 6, Calificacion: 85, Genero: "Masculino" }
        ],
        datos_graficos: {
            calificaciones: [85, 70, 95, 88, 60, 92, 75, 80, 87, 68, 90, 72, 82, 85],
            horas_estudio: [5, 3, 8, 6, 2, 7, 4, 5, 6, 3, 7, 4, 5, 6],
            generos: ["Femenino", "Masculino", "Femenino", "Masculino", "Femenino", "Masculino", "Femenino", "Masculino", "Femenino", "Masculino", "Femenino", "Masculino", "Femenino", "Masculino"],
            nombres: ["Alicia", "Bruno", "Camila", "Diego", "Elena", "Fernando", "Gabriela", "Hector", "Isabella", "Javier", "Karina", "Luis", "Mariana", "Nicolas"]
        }
    };
}

// Función para configurar eventos
function configurarEventos() {
    // Eventos de tabs
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            cambiarTab(tabName);
        });
    });
}

// Función para cambiar de tab
function cambiarTab(tabName) {
    // Remover clase active de todos los tabs
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
    
    // Activar el tab seleccionado
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(tabName).classList.add('active');
    
    currentTab = tabName;
    
    // Renderizar el gráfico correspondiente
    renderizarGraficoEspecifico(tabName);
}

// Función para renderizar estadísticas
function renderizarEstadisticas() {
    const statsGrid = document.getElementById('statsGrid');
    const stats = datosAnalisis.estadisticas;
    
    const statsHTML = `
        <div class="stat-card">
            <div class="stat-value">${stats.total_estudiantes}</div>
            <div class="stat-label">Total Estudiantes</div>
        </div>
        <div class="stat-card">
            <div class="stat-value">${stats.promedio_calificacion}</div>
            <div class="stat-label">Calificación Promedio</div>
        </div>
        <div class="stat-card">
            <div class="stat-value">${stats.promedio_horas_estudio}</div>
            <div class="stat-label">Horas de Estudio Promedio</div>
        </div>
        <div class="stat-card">
            <div class="stat-value">${stats.max_calificacion}</div>
            <div class="stat-label">Calificación Máxima</div>
        </div>
        <div class="stat-card">
            <div class="stat-value">${stats.min_calificacion}</div>
            <div class="stat-label">Calificación Mínima</div>
        </div>
        <div class="stat-card">
            <div class="stat-value">${stats.max_horas}</div>
            <div class="stat-label">Horas Máximas</div>
        </div>
    `;
    
    statsGrid.innerHTML = statsHTML;
}

// Función para renderizar tabla
function renderizarTabla() {
    const tbody = document.querySelector('#dataTable tbody');
    const datos = datosAnalisis.datos_tabla;
    
    const rowsHTML = datos.map(estudiante => `
        <tr>
            <td>${estudiante.Nombre}</td>
            <td>${estudiante.Horas_Estudio}</td>
            <td>${estudiante.Calificacion}</td>
            <td>${estudiante.Genero}</td>
        </tr>
    `).join('');
    
    tbody.innerHTML = rowsHTML;
}

// Función para renderizar gráficos
function renderizarGraficos() {
    renderizarGraficoEspecifico(currentTab);
}

// Función para renderizar gráfico específico
function renderizarGraficoEspecifico(tabName) {
    switch(tabName) {
        case 'scatter':
            renderizarGraficoDispersion();
            break;
        case 'histogram':
            renderizarHistograma();
            break;
        case 'gender':
            renderizarGraficoGenero();
            break;
        case 'correlation':
            renderizarCorrelacion();
            break;
        case 'static':
            mostrarImagenEstatica();
            break;
    }
}

// Función para renderizar gráfico de dispersión
function renderizarGraficoDispersion() {
    const datos = datosAnalisis.datos_graficos;
    
    const trace = {
        x: datos.horas_estudio,
        y: datos.calificaciones,
        mode: 'markers',
        type: 'scatter',
        marker: {
            size: datos.calificaciones.map(c => c / 3),
            color: datos.generos.map(g => g === 'Femenino' ? '#e91e63' : '#2196f3'),
            opacity: 0.7
        },
        text: datos.nombres,
        hovertemplate: '<b>%{text}</b><br>Horas: %{x}<br>Calificación: %{y}<extra></extra>'
    };
    
    const layout = {
        title: 'Relación entre Horas de Estudio y Calificación',
        xaxis: { title: 'Horas de Estudio' },
        yaxis: { title: 'Calificación' },
        hovermode: 'closest',
        template: 'plotly_white'
    };
    
    Plotly.newPlot('scatterPlot', [trace], layout);
}

// Función para renderizar histograma
function renderizarHistograma() {
    const datos = datosAnalisis.datos_graficos;
    
    const trace = {
        x: datos.calificaciones,
        type: 'histogram',
        nbinsx: 8,
        marker: {
            color: '#667eea',
            opacity: 0.7
        }
    };
    
    const layout = {
        title: 'Distribución de Calificaciones',
        xaxis: { title: 'Calificación' },
        yaxis: { title: 'Frecuencia' },
        template: 'plotly_white'
    };
    
    Plotly.newPlot('histogramChart', [trace], layout);
}

// Función para renderizar gráfico por género
function renderizarGraficoGenero() {
    const datos = datosAnalisis.datos_graficos;
    
    // Agrupar datos por género
    const generos = {};
    datos.generos.forEach((genero, index) => {
        if (!generos[genero]) {
            generos[genero] = [];
        }
        generos[genero].push(datos.calificaciones[index]);
    });
    
    const promedios = {};
    Object.keys(generos).forEach(genero => {
        promedios[genero] = generos[genero].reduce((a, b) => a + b, 0) / generos[genero].length;
    });
    
    const trace = {
        x: Object.keys(promedios),
        y: Object.values(promedios),
        type: 'bar',
        marker: {
            color: ['#e91e63', '#2196f3'],
            opacity: 0.8
        }
    };
    
    const layout = {
        title: 'Promedio de Calificaciones por Género',
        xaxis: { title: 'Género' },
        yaxis: { title: 'Calificación Promedio' },
        template: 'plotly_white'
    };
    
    Plotly.newPlot('genderChart', [trace], layout);
}

// Función para renderizar correlación
function renderizarCorrelacion() {
    const datos = datosAnalisis.datos_graficos;
    
    // Calcular correlación
    const correlacion = calcularCorrelacion(datos.horas_estudio, datos.calificaciones);
    
    // Actualizar valor de correlación
    document.getElementById('correlationValue').textContent = correlacion.toFixed(3);
    
    // Crear matriz de correlación
    const trace = {
        z: [[1, correlacion], [correlacion, 1]],
        x: ['Horas de Estudio', 'Calificación'],
        y: ['Horas de Estudio', 'Calificación'],
        type: 'heatmap',
        colorscale: 'RdBu',
        zmid: 0,
        text: [[`1.000`, `${correlacion.toFixed(3)}`], [`${correlacion.toFixed(3)}`, '1.000']],
        texttemplate: '%{text}',
        textfont: { size: 16 },
        hoverongaps: false
    };
    
    const layout = {
        title: `Matriz de Correlación (r = ${correlacion.toFixed(3)})`,
        template: 'plotly_white'
    };
    
    Plotly.newPlot('correlationChart', [trace], layout);
    
    // Actualizar interpretación
    actualizarInterpretacion(correlacion);
}

// Función para calcular correlación de Pearson
function calcularCorrelacion(x, y) {
    const n = x.length;
    const sumX = x.reduce((a, b) => a + b, 0);
    const sumY = y.reduce((a, b) => a + b, 0);
    const sumXY = x.reduce((sum, xi, i) => sum + xi * y[i], 0);
    const sumX2 = x.reduce((sum, xi) => sum + xi * xi, 0);
    const sumY2 = y.reduce((sum, yi) => sum + yi * yi, 0);
    
    const numerador = n * sumXY - sumX * sumY;
    const denominador = Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY));
    
    return denominador === 0 ? 0 : numerador / denominador;
}

// Función para actualizar interpretación
function actualizarInterpretacion(correlacion) {
    const interpretation = document.getElementById('interpretation');
    let texto = '';
    
    if (correlacion > 0.7) {
        texto = 'Correlación positiva fuerte. Existe una relación muy clara entre más horas de estudio y mejores calificaciones.';
    } else if (correlacion > 0.3) {
        texto = 'Correlación positiva moderada. Hay una relación positiva entre horas de estudio y calificaciones.';
    } else if (correlacion > 0) {
        texto = 'Correlación positiva débil. Existe una ligera tendencia positiva entre las variables.';
    } else if (correlacion === 0) {
        texto = 'No hay correlación lineal entre las variables.';
    } else {
        texto = 'Correlación negativa. Las variables tienden a moverse en direcciones opuestas.';
    }
    
    interpretation.innerHTML = `<p>${texto}</p>`;
}

// Función para mostrar imagen estática
function mostrarImagenEstatica() {
    const img = document.getElementById('staticImage');
    img.src = 'graficos_estaticos.png';
    img.onerror = function() {
        this.style.display = 'none';
        this.parentElement.innerHTML = '<p>Los gráficos estáticos se generarán cuando ejecutes el script de Python.</p>';
    };
}

// Funciones de utilidad
function mostrarCarga() {
    // Implementar indicador de carga si es necesario
    console.log('Cargando...');
}

function ocultarCarga() {
    // Ocultar indicador de carga
    console.log('Carga completada');
}

function mostrarError(mensaje) {
    console.error(mensaje);
    // Aquí podrías mostrar un mensaje de error en la UI
}

// Función para exportar datos
function exportarDatos() {
    const datos = JSON.stringify(datosAnalisis, null, 2);
    const blob = new Blob([datos], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'analisis_rendimiento_estudiantes.json';
    a.click();
    URL.revokeObjectURL(url);
}

// Función para imprimir reporte
function imprimirReporte() {
    window.print();
}

// Agregar funciones al objeto window para acceso global
window.exportarDatos = exportarDatos;
window.imprimirReporte = imprimirReporte;
