# Pokédex React

## Descripción del proyecto

Aplicación web desarrollada con React que consume la PokéAPI para mostrar un listado de Pokémon y permite gestionarlos mediante operaciones CRUD (crear, leer, modificar y eliminar).

La aplicación cuenta con las siguientes páginas:

- **Inicio:** página de bienvenida.
- **Pokémon:** listado de Pokémon obtenidos desde la API, con formulario para agregar, editar y eliminar.
- **Detalle:** información de un Pokémon seleccionado.
- **Contacto:** formulario que permite enviar correos electrónicos reales mediante Web3Forms.

Como la PokéAPI no permite guardar modificaciones, los cambios del CRUD se manejan localmente con el estado de React.

## Tecnologías utilizadas

- React
- JavaScript
- React Router DOM
- CSS
- Vite
- PokéAPI (https://pokeapi.co)
- Web3Forms (https://web3forms.com)

## Instrucciones para ejecutarlo

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/Carlos-Pedeflous/pokedex-react.git
   ```

2. Entrar a la carpeta del proyecto:

   ```bash
   cd pokedex-react
   ```

3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Para que funcione el formulario de contacto, reemplazar `TU_ACCESS_KEY_DE_WEB3FORMS` en el archivo `src/pages/Contact.jsx` por la Access Key obtenida en https://web3forms.com.

5. Ejecutar el proyecto:

   ```bash
   npm run dev
   ```

6. Abrir en el navegador la dirección que aparece en la terminal (por defecto http://localhost:5173).
