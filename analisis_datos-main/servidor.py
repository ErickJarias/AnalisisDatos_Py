#!/usr/bin/env python3
"""
Servidor web simple para la aplicación de análisis de datos
"""

import http.server
import socketserver
import webbrowser
import os
from pathlib import Path

# Configuración del servidor
PUERTO = 8000
DIRECTORIO = Path(__file__).parent

class ManejadorHTTP(http.server.SimpleHTTPRequestHandler):
    """Manejador HTTP personalizado"""
    
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(DIRECTORIO), **kwargs)
    
    def end_headers(self):
        # Agregar headers CORS para permitir acceso desde cualquier origen
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()

def iniciar_servidor():
    """Iniciar el servidor HTTP"""
    try:
        with socketserver.TCPServer(("", PUERTO), ManejadorHTTP) as httpd:
            print(f"🚀 Servidor iniciado en http://localhost:{PUERTO}")
            print(f"📁 Sirviendo archivos desde: {DIRECTORIO}")
            print(f"🌐 Abriendo navegador automáticamente...")
            print(f"⏹️  Presiona Ctrl+C para detener el servidor")
            
            # Abrir navegador automáticamente
            webbrowser.open(f'http://localhost:{PUERTO}')
            
            # Mantener el servidor corriendo
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print(f"\n🛑 Servidor detenido por el usuario")
    except OSError as e:
        if e.errno == 48:  # Puerto ya en uso
            print(f"❌ Error: El puerto {PUERTO} ya está en uso")
            print(f"💡 Intenta con otro puerto o cierra la aplicación que lo esté usando")
        else:
            print(f"❌ Error al iniciar el servidor: {e}")
    except Exception as e:
        print(f"❌ Error inesperado: {e}")

if __name__ == "__main__":
    print("📊 Iniciando servidor para Análisis de Rendimiento Estudiantil")
    print("=" * 60)
    iniciar_servidor()
