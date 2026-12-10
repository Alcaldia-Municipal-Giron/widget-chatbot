# Widget de chatbot

Interfaz de chat flotante desarrollada con Svelte, TypeScript y Vite. Puede ejecutarse como aplicación de prueba o compilarse como un widget para incluirlo en una página web, por ejemplo, un proyecto PHP.

Este repositorio contiene el **frontend**. Las respuestas, los documentos y la lógica de IA dependen de un backend compatible que se instala y ejecuta por separado.

## Requisitos

- Node.js compatible con Vite 8: versión 20.19 o superior dentro de la rama 20, o 22.12 o superior. El proyecto se ha comprobado con Node.js 24.
- npm, incluido con Node.js.
- Para obtener respuestas reales, el backend FastAPI y sus dependencias deben estar configurados y ejecutándose por separado.

Los ejemplos usan PowerShell en Windows. Si la política de ejecución bloquea `npm`, usa `npm.cmd` como se muestra. En macOS o Linux, utiliza `npm`.

## Instalación

1. Clona el repositorio y entra en su carpeta:

   ```powershell
   git clone <URL_DEL_REPOSITORIO>
   cd widget-chatbot
   ```

   Sustituye la URL de ejemplo por la real. Si ya tienes el proyecto, abre una terminal en su carpeta.

2. Instala las dependencias a partir del archivo de bloqueo:

   ```powershell
   npm.cmd ci
   ```

3. Inicia el backend siguiendo las instrucciones de su repositorio. Por defecto, este frontend se conecta a `http://localhost:8000`. Para obtener respuestas reales, también deben estar disponibles los servicios que utilice el backend, como su base de datos y el modelo de IA.

## Uso en desarrollo

Inicia el servidor:

```powershell
npm.cmd run dev
```

Abre la dirección que muestra la terminal, normalmente `http://localhost:5173/`, y pulsa el botón flotante. El backend debe permitir el origen exacto de la página; `localhost` y `127.0.0.1` son orígenes diferentes.

Para probar el widget compilado, ejecuta `npm.cmd run build:widget` y abre `http://localhost:5173/widget-demo.html` con el servidor de desarrollo en marcha. Después de cambiar el código fuente, vuelve a generar el widget y recarga esta página: los archivos compilados no se actualizan automáticamente.

Escribe una pregunta y pulsa **Enter** o el botón de enviar. Usa **Shift + Enter** para insertar un salto de línea. Al minimizar el panel se conserva la conversación durante la visita; al recargar la página se inicia una nueva sesión y se borra el historial visible.

## Configurar el backend

`VITE_API_URL` indica la dirección base del backend; el frontend agrega `/chat` automáticamente. Por defecto es `http://localhost:8000`. Puedes crear un archivo `.env.local` en la raíz:

```dotenv
VITE_API_URL=http://localhost:8000
```

Reinicia el servidor de desarrollo después de cambiarlo. La dirección se incorpora al JavaScript al generar la aplicación o el widget; si cambia, debes compilar otra vez. Las variables `VITE_` son visibles en el navegador: no incluyas contraseñas ni claves privadas.

El frontend envía `POST /chat` con `Content-Type: application/json` y un cuerpo como este:

```json
{ "session_id": "identificador-de-sesion", "message": "Hola" }
```

Espera un flujo `text/event-stream` con eventos JSON `token` (con `content`), `done` y, cuando corresponda, `error` (con `message`). Si el flujo termina sin `done`, informa un error. Los botones de plataformas dependen de una frase específica del backend; si cambia, puede ser necesario adaptar `src/lib/services/sourceOptions.ts`.

## Generar el widget para una página PHP

En PowerShell, configura la dirección base de FastAPI y compila:

```powershell
$env:VITE_API_URL = 'https://api.ejemplo.com'
npm.cmd run build:widget
```

El comando genera `dist-widget/chatbot.js` y `dist-widget/chatbot.css`. Copia ambos archivos juntos al servidor web, por ejemplo en la carpeta pública `chatbot`. En la plantilla PHP, antes de `</body>`, agrega:

```html
<script src="/chatbot/chatbot.js" defer></script>
```

El script carga el CSS desde la misma carpeta y crea el widget automáticamente. Los estilos se alojan en un Shadow DOM para aislarlos de la página. La URL de FastAPI se incorpora al compilar; reemplaza `https://api.ejemplo.com` por la dirección real, sin `/chat` al final. Si no se configura, se usa `http://localhost:8000`, útil solo cuando el backend sea accesible desde el navegador en esa dirección.

Si se utiliza un proxy en el mismo dominio que atiende `/chat`, puedes generar URL relativas creando `.env.production.local` en la raíz con este contenido:

```dotenv
VITE_API_URL=
```

Antes de compilar, elimina cualquier variable con ese nombre de la terminal, pues tiene prioridad sobre los archivos `.env`:

```powershell
Remove-Item Env:VITE_API_URL -ErrorAction SilentlyContinue
npm.cmd run build:widget
```

Los archivos `*.local` están excluidos de Git. Para un backend en otro origen, configura CORS en FastAPI. En ambos casos el servidor debe permitir las respuestas progresivas SSE, y una página HTTPS debe conectar con un backend HTTPS o con un proxy del mismo origen. La integración y el backend deben probarse en el entorno de destino; generar los archivos no los publica. CORS no reemplaza la autenticación o los controles de acceso del backend.

Los archivos de `dist-widget` son generados y están excluidos de Git. Tras actualizar el código o la dirección del backend, genera y copia de nuevo ambos archivos al servidor.

El widget cuenta con temas claro y oscuro. Al abrir la página respeta `data-theme="light"` o `data-theme="dark"` en `<html>`; si no está definido, usa la preferencia del sistema. El botón en la cabecera permite cambiar el tema durante la visita. La paleta se puede modificar en `src/chat-theme.css`.

### Personalizar el asistente

Edita `src/lib/config/assistant.ts`: cambia `title` para actualizar el nombre en la cabecera y la bienvenida. La misma imagen se usa en la cabecera, la bienvenida, el indicador de espera y las respuestas del asistente. Deja `imageUrl` vacío para usar el ícono de robot; para usar una imagen, indica su URL pública o impórtala desde `src/assets`:

```ts
import imagenBot from '../../assets/mi-bot.png';

export const assistant = {
  title: 'Asistente virtual',
  imageUrl: imagenBot,
};
```

Copia primero la imagen a `src/assets`. Después de cambiar la configuración, ejecuta `npm.cmd run build:widget` y vuelve a copiar los archivos generados al servidor. Si usas una URL pública, debe ser accesible desde el navegador de los usuarios. Si la imagen no carga, se mostrará el ícono de robot.

## Comandos disponibles

| Comando | Uso |
| --- | --- |
| `npm.cmd run dev` | Inicia la aplicación de desarrollo. |
| `npm.cmd run check` | Comprueba Svelte y TypeScript. |
| `npm.cmd run build` | Genera la aplicación de prueba en `dist/`. |
| `npm.cmd run preview` | Sirve la aplicación de `dist/` después de compilarla. |
| `npm.cmd run build:widget` | Genera los archivos insertables en `dist-widget/`. |

## Estructura principal

```text
src/
├── lib/
│   ├── components/       # Widget, cabecera, mensajes, entrada y avatar
│   ├── config/           # Título e imagen del asistente
│   ├── services/         # Comunicación SSE y opciones de plataforma
│   └── types/            # Tipos de los mensajes
├── chat-theme.css        # Paleta clara y oscura del chat
├── App.svelte            # Página de prueba de la aplicación
├── main.ts               # Entrada de la aplicación
└── widget.ts             # Entrada del widget insertable
widget-demo.html          # Página de prueba del widget compilado
vite.widget.config.ts     # Configuración de compilación del widget
```

## Solución de problemas

- **No aparece el widget:** comprueba que `chatbot.js` y `chatbot.css` estén generados en la misma carpeta pública, y revisa la ruta de la etiqueta y la consola del navegador.
- **No se obtiene respuesta:** verifica que FastAPI esté activo, que `VITE_API_URL` apunte a la dirección correcta y que los servicios del backend funcionen. Si cambiaste la URL, recompila.
- **Error de CORS:** el backend debe permitir el origen exacto de la página, incluido protocolo, dominio y puerto, o debe usarse un proxy del mismo origen.
- **La respuesta aparece completa de una vez:** comprueba que el proxy y el servidor permitan SSE y no acumulen el flujo.
- **No se refleja un cambio:** vuelve a compilar el widget, actualiza los archivos publicados y recarga la página.
