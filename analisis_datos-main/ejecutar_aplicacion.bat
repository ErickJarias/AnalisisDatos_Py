@echo off
chcp 65001 >nul
title Análisis de Rendimiento Estudiantil

echo.
echo ========================================
echo   📊 ANÁLISIS DE RENDIMIENTO ESTUDIANTIL
echo ========================================
echo.

echo 🔍 Verificando dependencias...
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Error: Python no está instalado o no está en el PATH
    echo 💡 Instala Python desde https://python.org
    pause
    exit /b 1
)

echo ✅ Python encontrado
echo.

echo 📊 Generando análisis de datos...
python analisis_datos.py
if errorlevel 1 (
    echo ❌ Error al generar el análisis
    pause
    exit /b 1
)

echo.
echo ✅ Análisis completado exitosamente!
echo.

echo 🌐 Iniciando servidor web...
echo 💡 El navegador se abrirá automáticamente
echo 💡 Para detener el servidor, presiona Ctrl+C
echo.

python servidor.py

pause
