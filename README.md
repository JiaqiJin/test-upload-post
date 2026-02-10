# Upload Post Script (Instalación y Uso)

Este script sube automáticamente una imagen a Instagram, Facebook, X (Twitter) y Pinterest.

## Prerrequisitos

*   **Node.js**: Asegúrate de tener Node.js instalado. (Descargar en [nodejs.org](https://nodejs.org/))

## Instalación

1.  **Instalar dependencias**:
    Abre una terminal en la carpeta del proyecto y ejecuta:
    ```bash
    npm install
    ```

2.  **Configurar credenciales**:
    Crea un archivo llamado `.env` en la raíz del proyecto y añade tu API Key:
    ```env
    API_KEY=tu_api_key_aqui
    ```

3.  **Preparar la imagen**:
    Coloca la imagen que quieres subir en la carpeta raíz y asegúrate de que se llame `imagen_alta_resolucion.png`.

## Ejecución

Para iniciar la subida, ejecuta:
```bash
node upload_post.js
```

## Notas Importantes

*   **Pinterest**: Debes tener al menos un tablero creado en tu perfil de Pinterest. El script elegirá automáticamente el primero.
*   **Facebook**: Solo sube a Páginas de Facebook, no a perfiles personales.
*   **Duplicados**: Si intentas subir la misma imagen en un corto periodo de tiempo, las redes sociales podrían rechazarla por duplicado.

## Documentación y Guía Técnica

*   **`GUIDE.md`**: Explica cómo funciona el script internamente (especialmente la obtención de IDs).
*   **`upload.md`**: Contiene la documentación completa de la API y todos los detalles del contenido.
