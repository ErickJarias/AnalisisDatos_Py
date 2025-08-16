import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import plotly.express as px
import plotly.graph_objects as go
from plotly.subplots import make_subplots
import json
import os
import numpy as np

# Configurar el estilo de las gráficas
plt.style.use('seaborn-v0_8')
sns.set_palette("husl")

def cargar_datos():
    """Cargar los datos del archivo Excel"""
    try:
        df = pd.read_excel('rendimiento_estudiantes.xlsx')
        return df
    except Exception as e:
        print(f"Error al cargar los datos: {e}")
        return None

def generar_estadisticas(df):
    """Generar estadísticas descriptivas de los datos"""
    # Limpiar datos eliminando filas con valores NaN
    df_clean = df.dropna()
    
    stats = {
        'total_estudiantes': len(df_clean),
        'promedio_calificacion': round(df_clean['Calificacion'].mean(), 2),
        'promedio_horas_estudio': round(df_clean['Horas_Estudio'].mean(), 2),
        'max_calificacion': df_clean['Calificacion'].max(),
        'min_calificacion': df_clean['Calificacion'].min(),
        'max_horas': df_clean['Horas_Estudio'].max(),
        'min_horas': df_clean['Horas_Estudio'].min(),
        'distribucion_genero': df_clean['Genero'].value_counts().to_dict()
    }
    return stats

def generar_graficos_matplotlib(df):
    """Generar gráficos usando matplotlib y guardarlos como imágenes"""
    # Crear figura con subplots
    fig, axes = plt.subplots(2, 2, figsize=(15, 12))
    fig.suptitle('Análisis de Rendimiento Estudiantil', fontsize=16, fontweight='bold')
    
    # 1. Distribución de calificaciones
    axes[0, 0].hist(df['Calificacion'], bins=10, alpha=0.7, color='skyblue', edgecolor='black')
    axes[0, 0].set_title('Distribución de Calificaciones')
    axes[0, 0].set_xlabel('Calificación')
    axes[0, 0].set_ylabel('Frecuencia')
    axes[0, 0].grid(True, alpha=0.3)
    
    # 2. Relación entre horas de estudio y calificación
    axes[0, 1].scatter(df['Horas_Estudio'], df['Calificacion'], alpha=0.7, s=100)
    axes[0, 1].set_title('Relación: Horas de Estudio vs Calificación')
    axes[0, 1].set_xlabel('Horas de Estudio')
    axes[0, 1].set_ylabel('Calificación')
    axes[0, 1].grid(True, alpha=0.3)
    
    # Agregar línea de tendencia
    z = np.polyfit(df['Horas_Estudio'], df['Calificacion'], 1)
    p = np.poly1d(z)
    axes[0, 1].plot(df['Horas_Estudio'], p(df['Horas_Estudio']), "r--", alpha=0.8)
    
    # 3. Distribución por género
    df_genero = df.groupby('Genero')['Calificacion'].mean().reset_index()
    axes[1, 0].bar(df_genero['Genero'], df_genero['Calificacion'], color=['lightcoral', 'lightblue'])
    axes[1, 0].set_title('Promedio de Calificaciones por Género')
    axes[1, 0].set_xlabel('Género')
    axes[1, 0].set_ylabel('Calificación Promedio')
    axes[1, 0].grid(True, alpha=0.3)
    
    # 4. Boxplot de calificaciones por género
    df.boxplot(column='Calificacion', by='Genero', ax=axes[1, 1])
    axes[1, 1].set_title('Distribución de Calificaciones por Género')
    axes[1, 1].set_xlabel('Género')
    axes[1, 1].set_ylabel('Calificación')
    axes[1, 1].grid(True, alpha=0.3)
    
    plt.tight_layout()
    plt.savefig('graficos_estaticos.png', dpi=300, bbox_inches='tight')
    plt.close()

def generar_graficos_plotly(df):
    """Generar gráficos interactivos con Plotly y guardarlos como HTML"""
    # 1. Gráfico de dispersión interactivo
    fig_scatter = px.scatter(df, x='Horas_Estudio', y='Calificacion', 
                            color='Genero', size='Calificacion',
                            hover_data=['Nombre'],
                            title='Relación entre Horas de Estudio y Calificación por Género')
    fig_scatter.update_layout(
        xaxis_title="Horas de Estudio",
        yaxis_title="Calificación",
        template="plotly_white"
    )
    fig_scatter.write_html('scatter_plot.html')
    
    # 2. Gráfico de barras por género
    fig_barras = px.bar(df.groupby('Genero')['Calificacion'].mean().reset_index(),
                        x='Genero', y='Calificacion',
                        title='Promedio de Calificaciones por Género',
                        color='Genero')
    fig_barras.update_layout(
        xaxis_title="Género",
        yaxis_title="Calificación Promedio",
        template="plotly_white"
    )
    fig_barras.write_html('barras_genero.html')
    
    # 3. Histograma de calificaciones
    fig_hist = px.histogram(df, x='Calificacion', nbins=10,
                           title='Distribución de Calificaciones',
                           color_discrete_sequence=['lightblue'])
    fig_hist.update_layout(
        xaxis_title="Calificación",
        yaxis_title="Frecuencia",
        template="plotly_white"
    )
    fig_hist.write_html('histograma_calificaciones.html')
    
    # 4. Gráfico de correlación
    correlation = df[['Horas_Estudio', 'Calificacion']].corr().iloc[0, 1]
    
    fig_corr = go.Figure(data=go.Heatmap(
        z=[[1, correlation], [correlation, 1]],
        x=['Horas de Estudio', 'Calificación'],
        y=['Horas de Estudio', 'Calificación'],
        colorscale='RdBu',
        zmid=0,
        text=[[f'1.00', f'{correlation:.3f}'], [f'{correlation:.3f}', '1.00']],
        texttemplate="%{text}",
        textfont={"size": 16},
        hoverongaps=False
    ))
    
    fig_corr.update_layout(
        title=f'Matriz de Correlación (r = {correlation:.3f})',
        template="plotly_white"
    )
    fig_corr.write_html('correlacion.html')

def generar_datos_json(df, stats):
    """Generar datos en formato JSON para la aplicación web"""
    # Limpiar datos eliminando filas con valores NaN
    df_clean = df.dropna()
    
    # Preparar datos para las tablas
    datos_tabla = df_clean.to_dict('records')
    
    # Convertir tipos numpy a Python nativo para JSON
    datos_graficos = {
        'calificaciones': df_clean['Calificacion'].astype(float).tolist(),
        'horas_estudio': df_clean['Horas_Estudio'].astype(int).tolist(),
        'generos': df_clean['Genero'].astype(str).tolist(),
        'nombres': df_clean['Nombre'].astype(str).tolist()
    }
    
    # Convertir estadísticas a tipos nativos de Python
    stats_nativo = {}
    for key, value in stats.items():
        if isinstance(value, (np.integer, np.floating)):
            stats_nativo[key] = value.item()
        elif isinstance(value, dict):
            stats_nativo[key] = {k: v.item() if isinstance(v, (np.integer, np.floating)) else v for k, v in value.items()}
        else:
            stats_nativo[key] = value
    
    # Combinar todo
    datos_completos = {
        'estadisticas': stats_nativo,
        'datos_tabla': datos_tabla,
        'datos_graficos': datos_graficos
    }
    
    # Guardar como JSON
    with open('datos_analisis.json', 'w', encoding='utf-8') as f:
        json.dump(datos_completos, f, ensure_ascii=False, indent=2)
    
    return datos_completos

def main():
    """Función principal"""
    print("Iniciando análisis de datos...")
    
    # Cargar datos
    df = cargar_datos()
    if df is None:
        print("No se pudieron cargar los datos")
        return
    
    print(f"Datos cargados exitosamente: {len(df)} estudiantes")
    
    # Generar estadísticas
    stats = generar_estadisticas(df)
    print("Estadísticas generadas:")
    for key, value in stats.items():
        print(f"  {key}: {value}")
    
    # Generar gráficos estáticos
    try:
        generar_graficos_matplotlib(df)
        print("Gráficos estáticos generados: graficos_estaticos.png")
    except Exception as e:
        print(f"Error al generar gráficos estáticos: {e}")
    
    # Generar gráficos interactivos
    try:
        generar_graficos_plotly(df)
        print("Gráficos interactivos generados")
    except Exception as e:
        print(f"Error al generar gráficos interactivos: {e}")
    
    # Generar datos JSON
    datos_json = generar_datos_json(df, stats)
    print("Datos JSON generados: datos_analisis.json")
    
    print("\nAnálisis completado exitosamente!")
    print("Archivos generados:")
    print("  - graficos_estaticos.png")
    print("  - scatter_plot.html")
    print("  - barras_genero.html")
    print("  - histograma_calificaciones.html")
    print("  - correlacion.html")
    print("  - datos_analisis.json")

if __name__ == "__main__":
    main()
