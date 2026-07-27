# Colección de instrumentos musicales del mundo

## Nombre del estudiante
Samir Alvarado Contreras

## Descripción del proyecto
Aplicación web para registrar y administrar instrumentos musicales de diferentes
culturas del mundo. Permite registrar usuarios, iniciar sesión mediante JWT y
administrar un CRUD completo de instrumentos (país de origen, familia, material,
sonido característico, antigüedad, etc.), protegido por autenticación.

## Tecnologías utilizadas
- Node.js
- Express
- MongoDB (local) + Mongoose
- JSON Web Token (jsonwebtoken)
- bcryptjs
- dotenv
- cors
- HTML5, CSS3, JavaScript clásico
- Fetch API
- Local Storage

## Dependencias
```
express, mongoose, bcryptjs, jsonwebtoken, dotenv, cors
```
Dependencia de desarrollo: `nodemon`

## Pasos de instalación
1. Clonar o descomprimir el proyecto.
2. Ejecutar `npm install` para instalar las dependencias.
3. Copiar `.env.example` a `.env` y completar los valores:
   ```
   PORT=3000
   MONGO_URI=mongodb://127.0.0.1:27017/instrumentosMusicales
   JWT_SECRET=una_clave_secreta_segura
   ```
4. Asegurarse de tener MongoDB corriendo localmente (`mongod`).

## Dirección de MongoDB
```
mongodb://127.0.0.1:27017/instrumentosMusicales
```

## Forma de ejecutar el proyecto
```
npm run dev
```
o bien
```
npm start
```
Luego abrir en el navegador: `http://localhost:3000/registro.html`

## Rutas de la API

### Autenticación
| Método | Ruta                  | Descripción                     |
|--------|-----------------------|----------------------------------|
| POST   | /api/auth/registro    | Registra un nuevo usuario       |
| POST   | /api/auth/login       | Inicia sesión y devuelve un JWT |
| GET    | /api/auth/perfil      | Devuelve los datos del token    |

### CRUD de instrumentos
| Método | Ruta                     | Descripción                  |
|--------|--------------------------|-------------------------------|
| GET    | /api/instrumentos        | Lista todos los instrumentos |
| GET    | /api/instrumentos/:id    | Consulta un instrumento      |
| POST   | /api/instrumentos        | Crea un instrumento          |
| PUT    | /api/instrumentos/:id    | Actualiza un instrumento     |
| DELETE | /api/instrumentos/:id    | Elimina un instrumento       |

Todas las rutas del CRUD requieren el encabezado:
```
Authorization: Bearer <token>
```

## Capturas
![Registro](img/registro.png)
![Inicio de sesión](img/inicioSesion.png)
![Bienvenida](img/bienvenida.png)
![Catálogo](img/catalogo.png)
![NuevoInstrumento](img/nuevoInstrumento.png)
![CatalogoActualizado](img/catalogoActualizado.png)
![CatalogoActualizado](img/catalogoActualizado.png)
![CatalogoActualizado](img/catalogoActualizado.png)

## Credenciales de prueba 
_(agregar un usuario de prueba una vez registrado, si corresponde)_
