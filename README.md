# Inventory Account - Control de Inventario

Aplicación de escritorio para gestión de inventario en bodega con sincronización en tiempo real entre múltiples dispositivos.

## Características

- **Sincronización en tiempo real** vía Firebase - todos los dispositivos ven los mismos datos
- **Panel de control en vivo** - ve qué está contando cada colaborador, ubicación actual y materiales
- **Ubicaciones faltantes** - lista visual de ubicaciones pendientes por contar
- **Escáner de códigos de barras** integrado
- **Exportación a Excel**
- **Múltiples roles** (admin, operador)
- **Tema claro** profesional
- **App de escritorio** - se ejecuta como aplicación nativa

## Instalación

1. Asegúrate de tener Python 3 instalado
2. Instala las dependencias:

```bash
pip install flask flask-cors
```

## Ejecución

### Como App de Escritorio (Recomendado)
Doble clic en `app.bat` - abre la app en modo ventana sin interfaz de navegador

### Como Servidor
Doble clic en `iniciar.bat` - inicia el servidor en tu navegador

### Manual
```bash
python server.py
```

## Acceso desde otros dispositivos

Al iniciar el servidor, se mostrarán dos URLs:

- **Local**: `http://127.0.0.1:5000` (solo esta PC)
- **Network**: `http://TU_IP:5000` (todos los dispositivos en la misma red WiFi)

### Para conectar móviles u otras PCs:
1. Conecta todos los dispositivos a la misma red WiFi
2. Abre el navegador en el otro dispositivo
3. Ingresa la URL "Network" que aparece al iniciar el servidor
4. Para mejor experiencia, agrega la página a la pantalla de inicio (instalar como PWA)

### Si no funciona el acceso desde otros dispositivos:
1. **Firewall de Windows**: Permite a Python en "Redes privadas"
2. **Misma red**: Todos los dispositivos deben estar en el mismo WiFi

## Panel de Control en Vivo

Desde el panel de admin > "Control en Vivo" puedes ver:

- **Resumen del turno**: operadores activos, ubicaciones contadas, diferencias
- **Progreso de bodega**: porcentaje general de avance por quincena
- **Por cada operador**:
  - 🔴 Ubicación actual en tiempo real
  - 📦 Materiales que está contando ahora (refs, stock SAP, cantidad contada)
  - ⏳ Lista de ubicaciones que faltan por contar
  - 📊 Estadísticas: ubicaciones contadas, refs, diferencias, precisión

## Estructura

```
InvTrack-Pro/
├── index.html          # Aplicación principal
├── server.py           # Servidor Flask
├── app.bat             # Lanzar como app de escritorio
├── iniciar.bat         # Lanzar servidor en navegador
├── requirements.txt    # Dependencias Python
└── README.md           # Este archivo
```

## Tecnologías

- **Frontend**: HTML/CSS/JS vanilla, PWA
- **Backend**: Flask (Python)
- **Base de datos en tiempo real**: Firebase Realtime Database
- **Escáner**: ZXing (códigos de barras)
- **Exportación**: SheetJS (Excel)
