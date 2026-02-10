# Guía de Uso del Script de Subida (Upload-Post)

Este documento explica paso a paso cómo funciona el script `upload_post.js`, con un enfoque técnico en cómo se obtienen los IDs necesarios, especialmente para Pinterest.

## 1. Configuración Inicial

Antes de ejecutar el script, asegúrate de tener lo siguiente:

1.  **Node.js instalado**: Verifica con `node -v`.
2.  **Dependencias**: Ejecuta `npm install`.
3.  **Archivo `.env`**: Con tu `API_KEY`.
4.  **Imagen**: `imagen_alta_resolucion.png` en la carpeta raíz.

## 2. Cómo Obtiene el ID del Tablero de Pinterest

**No necesitas proporcionar ninguna URL específica de Pinterest.** El script obtiene el ID consultando directamente a la API de Upload-Post, que a su vez consulta a tu cuenta de Pinterest conectada.

### El Proceso Técnico:

1.  **Llama a la API (Listar Tableros):**
    El script hace una petición `GET` a:
    `https://api.upload-post.com/api/uploadposts/pinterest/boards?profile=JiaqiJin`

2.  **Recibe la Respuesta (JSON):**
    La API devuelve una lista con todos tus tableros en este formato:
    ```json
    {
      "success": true,
      "boards": [
        {
          "id": "1234567890",  <-- ESTE ES EL ID QUE BUSCAMOS
          "name": "Mi Tablero",
          "url": "https://www.pinterest.com/usuario/mi-tablero"
        },
        {
          "id": "0987654321",
          "name": "Otro Tablero"
        }
      ]
    }
    ```

3.  **Selección Automática:**
    La función `getPinterestBoardId` en el script (líneas 140-161) toma el **primer tablero** de esa lista (`response.data.boards[0].id`) y lo guarda.

4.  **Uso del ID:**
    Ese ID (`1234567890`) se envía luego en el campo `pinterest_board_id` al hacer la subida final (`POST /api/upload_photos`).

### ¿Por qué no usamos la URL del tablero?
La API de Upload-Post necesita el **ID numérico interno** del tablero para saber dónde publicar. La URL (ej. `pinterest.com/usuario/tablero`) es para humanos; la API necesita el ID exacto que solo se obtiene listando los tableros.

## 3. Ejecución

Simplemente corre el comando:

```bash
node upload_post.js
```

El script hará todo el trabajo sucio de buscar esos IDs por ti.
