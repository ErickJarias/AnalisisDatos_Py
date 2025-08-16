# 📊 Análisis de Rendimiento Estudiantil

Una aplicación web completa para analizar datos de rendimiento estudiantil utilizando Python, HTML, CSS y JavaScript.

## 🚀 Características

- **Análisis de datos completo** con Python
- **Visualizaciones interactivas** con Plotly
- **Gráficos estáticos** con Matplotlib y Seaborn
- **Interfaz web moderna** y responsiva
- **Dashboard interactivo** con múltiples vistas
- **Análisis estadístico** automático
- **Exportación de datos** en formato JSON

## 📁 Estructura del Proyecto

```
prueba canalisi de datos/
├── rendimiento_estudiantes.xlsx    # Datos de entrada
├── analisis_datos.py               # Script de análisis en Python
├── index.html                      # Página principal
├── styles.css                      # Estilos CSS
├── script.js                       # Funcionalidad JavaScript
├── README.md                       # Este archivo
└── [archivos generados]            # Archivos creados por Python
```

## 🛠️ Requisitos

### Python
- Python 3.7+
- Librerías requeridas:
  - pandas
  - matplotlib
  - seaborn
  - plotly
  - openpyxl

### Navegador Web
- Navegador moderno con soporte para ES6+
- Conexión a internet (para cargar librerías CDN)

## 📋 Instalación y Uso

### 1. Instalar Dependencias de Python

```bash
pip install openpyxl pandas matplotlib seaborn plotly
```

### 2. Ejecutar Análisis de Datos

```bash
python analisis_datos.py
```

Este comando:
- Carga los datos del archivo Excel
- Genera estadísticas descriptivas
- Crea gráficos estáticos (PNG)
- Genera gráficos interactivos (HTML)
- Exporta datos en formato JSON

### 3. Abrir la Aplicación Web

Abre el archivo `index.html` en tu navegador web. La aplicación se cargará automáticamente con:

- **Estadísticas generales** en tarjetas visuales
- **Gráficos interactivos** en pestañas organizadas
- **Tabla de datos** completa
- **Análisis de correlación** entre variables

## 📊 Tipos de Visualizaciones

### 1. Gráfico de Dispersión
- Muestra la relación entre horas de estudio y calificación
- Coloreado por género
- Tamaño de puntos proporcional a la calificación
- Información detallada al hacer hover

### 2. Histograma de Calificaciones
- Distribución de frecuencias de calificaciones
- Análisis de la dispersión de notas

### 3. Análisis por Género
- Comparación de promedios por género
- Gráfico de barras con colores diferenciados

### 4. Matriz de Correlación
- Coeficiente de correlación de Pearson
- Visualización de la relación entre variables
- Interpretación automática de la correlación

### 5. Gráficos Estáticos
- Vista consolidada de todos los análisis
- Generados como imagen PNG de alta calidad

## 🔍 Análisis Incluidos

### Estadísticas Descriptivas
- Total de estudiantes
- Calificación promedio
- Horas de estudio promedio
- Valores máximos y mínimos
- Distribución por género

### Análisis de Correlación
- Coeficiente de correlación de Pearson
- Interpretación automática de la fuerza de la relación
- Visualización de la matriz de correlación

### Visualizaciones Interactivas
- Zoom y pan en gráficos
- Información detallada al hacer hover
- Personalización de colores y estilos

## 🎨 Personalización

### Modificar Estilos CSS
Edita `styles.css` para cambiar:
- Colores del tema
- Tipografías
- Espaciado y layout
- Efectos de animación

### Agregar Nuevos Gráficos
Modifica `analisis_datos.py` para:
- Crear nuevas visualizaciones
- Agregar análisis estadísticos adicionales
- Personalizar el formato de salida

### Extender Funcionalidad JavaScript
Edita `script.js` para:
- Agregar nuevas interacciones
- Implementar filtros de datos
- Crear nuevas funcionalidades de exportación

## 📱 Responsividad

La aplicación está diseñada para funcionar en:
- **Desktop**: Pantallas grandes con todas las funcionalidades
- **Tablet**: Layout adaptado para pantallas medianas
- **Mobile**: Diseño optimizado para dispositivos móviles

## 🚨 Solución de Problemas

### Error: "No module named 'openpyxl'"
```bash
pip install openpyxl
```

### Error: "ModuleNotFoundError: No module named 'pandas'"
```bash
pip install pandas
```

### Los gráficos no se muestran
- Verifica que Plotly esté instalado: `pip install plotly`
- Asegúrate de que el navegador tenga JavaScript habilitado
- Revisa la consola del navegador para errores

### Los datos no se cargan
- Ejecuta primero `python analisis_datos.py`
- Verifica que el archivo Excel esté en la misma carpeta
- Comprueba que el nombre del archivo sea exacto

## 🔧 Desarrollo

### Agregar Nuevas Variables
1. Modifica el archivo Excel con nuevas columnas
2. Actualiza `analisis_datos.py` para procesar los nuevos datos
3. Modifica `script.js` para mostrar las nuevas visualizaciones
4. Actualiza `index.html` si necesitas nuevos elementos de UI

### Crear Nuevos Gráficos
1. Agrega la función de generación en `analisis_datos.py`
2. Crea el contenedor HTML en `index.html`
3. Implementa la lógica de renderizado en `script.js`
4. Agrega el botón del tab correspondiente

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📞 Soporte

Si tienes problemas o preguntas:
1. Revisa la sección de solución de problemas
2. Verifica que todas las dependencias estén instaladas
3. Comprueba que los archivos estén en la ubicación correcta
4. Revisa la consola del navegador para errores

---

**Desarrollado con ❤️ usando Python, HTML, CSS y JavaScript**
