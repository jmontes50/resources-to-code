---
title: Visual Studio Code
description: Aprende a instalar y configurar Visual Studio Code para desarrollo web.
---

Visual Studio Code (VS Code) es un editor de código fuente ligero pero potente que se ejecuta en tu escritorio y está disponible para Windows, macOS y Linux. Es una herramienta fundamental para el desarrollo web moderno.

## Instalación en Windows

1.  Ve al sitio web oficial: [code.visualstudio.com](https://code.visualstudio.com/).
2.  Haz clic en el botón de descarga para **Windows**.
3.  Ejecuta el archivo instalador descargado (`VSCodeUserSetup-{version}.exe`).
4.  Sigue las instrucciones del asistente de instalación. Se recomienda dejar las opciones predeterminadas, asegurándote de marcar la opción "Agregar a PATH" si está disponible (generalmente lo está por defecto).

## Abriendo VS Code

Una vez instalado, puedes abrir VS Code desde el menú de inicio de Windows buscando "Visual Studio Code".

## Interfaz

La interfaz de VS Code es sencilla y se compone de las siguientes partes principales:

*   **Barra de actividades (Izquierda):** Te permite cambiar entre vistas como el Explorador de archivos, Buscar, Control de código fuente (Git), Ejecutar y depurar, y Extensiones.
*   **Barra lateral (Junto a la barra de actividades):** Muestra el contenido de la vista seleccionada en la barra de actividades (ej. tus archivos).
*   **Editor (Centro):** Aquí es donde escribes y editas tu código.
*   **Panel (Abajo):** Muestra la salida, información de depuración, errores y la terminal integrada.
*   **Barra de estado (Fondo):** Muestra información sobre el proyecto abierto y el archivo que estás editando.

## Archivos y Carpetas

Para empezar a trabajar:

1.  **Crear una carpeta:** Crea una carpeta en tu computadora donde guardarás tus proyectos (ej. `Documentos/MiWeb`).
2.  **Abrir la carpeta:** En VS Code, ve a `Archivo > Abrir carpeta...` y selecciona la carpeta que acabas de crear.
3.  **Crear un archivo:** En el panel "Explorador" (izquierda), haz clic en el icono de "Nuevo archivo" (o clic derecho > Nuevo archivo) y dale un nombre, por ejemplo `index.html`.

## Extensiones Recomendadas

Las extensiones añaden funcionalidad extra a VS Code. Para instalarlas, haz clic en el icono de **Extensiones** en la Barra de actividades (o presiona `Ctrl+Shift+X`) y busca los siguientes nombres:

### 1. Live Server
*   **Para qué sirve:** Crea un servidor de desarrollo local con función de recarga en vivo para páginas estáticas y dinámicas.
*   **Cómo usar:** Después de instalar, abre un archivo HTML, haz clic derecho en el editor y selecciona "Open with Live Server". Tu navegador se abrirá y actualizará automáticamente cuando guardes cambios.

### 2. vscode-icons (o Symbols)
*   **Para qué sirve:** Cambia los iconos de los archivos y carpetas para que sea más fácil identificarlos visualmente.
*   **Nota:** Si buscas "Symbols" y te refieres a una extensión de iconos específica, asegúrate de elegir una popular como `vscode-icons` o `Material Icon Theme`.

### 3. Catppuccin for VSCode
*   **Para qué sirve:** Es un tema de color suave y agradable para la vista.
*   **Cómo usar:** Instálalo y luego ve a `Archivo > Preferencias > Tema de color` y selecciona una de las variantes de Catppuccin (ej. Latte, Frappé, Macchiato, Mocha).

## Tu Primer Archivo HTML

¡Vamos a crear una página web simple!

1.  Crea un archivo llamado `index.html`.
2.  Escribe `!` y presiona `Tab`. VS Code generará automáticamente la estructura básica de HTML5.
3.  Dentro de la etiqueta `<body>`, escribe:
    ```html
    <h1>Hola Mundo!</h1>
    <p>Esta es mi primera página web con VS Code.</p>
    ```
4.  Guarda el archivo (`Ctrl+S`).
5.  Usa **Live Server** (clic derecho > Open with Live Server) para verlo en tu navegador.

## Recursos Adicionales

Aquí tienes algunos videos recomendados para aprender más:

*   [Curso de Visual Studio Code - Introducción](https://www.youtube.com/watch?v=CxF3ykWP1H4)
*   [Trucos de VS Code para ser más productivo](https://www.youtube.com/watch?v=Ei1y51K8jQk&pp=ygUOdnNjb2RlIG1pZHVkZXY%3D)
*   [Short sobre VS Code](https://www.youtube.com/shorts/0PIht0omzMM)
