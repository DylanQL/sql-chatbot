# SQL Chatbot con React

Esta aplicación proporciona una interfaz de chat para interactuar con una base de datos usando lenguaje natural.

## Características

- Interfaz de chat amigable
- Consultas a la base de datos en lenguaje natural
- Visualización de las consultas SQL ejecutadas
- Información detallada sobre el razonamiento detrás de cada consulta
- Resaltado de sintaxis para consultas SQL

## Requisitos previos

- Node.js (v14.0.0 o superior)
- npm o yarn

## Instalación

1. Clona este repositorio:
   ```bash
   git clone [URL del repositorio]
   cd sql-chatbot
   ```

2. Instala las dependencias:
   ```bash
   npm install
   # o
   yarn install
   ```

3. Inicia el servidor de desarrollo:
   ```bash
   npm start
   # o
   yarn start
   ```

4. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## API

La aplicación se comunica con un endpoint API:

```
POST http://localhost:3000/api/ask
```

Parámetros de la solicitud:
```json
{
    "question": "string" // Requerido - La pregunta en lenguaje natural sobre la base de datos
}
```

Respuesta exitosa (200 OK):
```json
{
    "success": true,
    "question": "string", // La pregunta original (trimmed)
    "answer": "string",   // La respuesta generada por la IA
    "metadata": {
        "iterations": number,    // Número de iteraciones realizadas
        "queriesExecuted": number, // Número de consultas SQL ejecutadas
        "queries": [            // Lista de consultas ejecutadas
            {
                "sql": "string",      // Consulta SQL ejecutada
                "reasoning": "string", // Razonamiento detrás de la consulta
                "hasError": boolean,   // Indica si hubo error en la consulta
                "error": string|null,  // Mensaje de error si existe
                "resultCount": number  // Número de resultados obtenidos
            }
        ]
    }
}
```

## Personalización

Puedes modificar los estilos y comportamientos en los componentes ubicados en el directorio `src/components/`.

## Scripts disponibles

En el directorio del proyecto, puedes ejecutar:

### `npm start`

Ejecuta la aplicación en modo desarrollo.
Abre [http://localhost:3000](http://localhost:3000) para verla en el navegador.

La página se recargará si haces cambios.
También verás errores de lint en la consola.

### `npm test`

Inicia el ejecutor de pruebas en modo interactivo.
Consulta la sección sobre [ejecutar pruebas](https://facebook.github.io/create-react-app/docs/running-tests) para más información.

### `npm run build`

Construye la aplicación para producción en la carpeta `build`.
Empaqueta correctamente React en modo producción y optimiza la construcción para el mejor rendimiento.

## Licencia

[MIT](LICENSE)
