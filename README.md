# 🎬 Evaluacion3 - Sistema de Gestión de Películas

Proyecto desarrollado con **Node.js + Express + MySQL**.

Aplicación web para administrar un catálogo de películas con operaciones CRUD.

---

## 🚀 Tecnologías utilizadas

- Node.js
- Express
- MySQL
- MySQL2
- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Bootstrap Icons
- Fetch API

---

# 📂 Estructura del proyecto

```
Evaluacion3
│
├── controllers
│      peliculasController.js
│
├── database
│      conexion.js
│
├── public
│   ├── css
│   │      estilos.css
│   │
│   └── js
│          app.js
│          validaciones.js
│
├── routes
│      peliculas.js
│
├── views
│      index.html
│
├── server.js
│
├── package.json
│
└── README.md
```

---

# ⚙️ Instalación

Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Entrar al proyecto:

```bash
cd Evaluacion3
```

Instalar dependencias:

```bash
npm install
```

---

# 🗄️ Base de datos

Crear la base de datos en MySQL:

```sql
CREATE DATABASE evaluacion3;
```

Seleccionar la base:

```sql
USE evaluacion3;
```

Crear tabla películas:

```sql
CREATE TABLE peliculas
(
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(100) NOT NULL,
    genero VARCHAR(50) NOT NULL,
    anio INT NOT NULL,
    descripcion TEXT
);
```

---

# ▶️ Ejecutar proyecto

Iniciar servidor:

```bash
npm start
```

Abrir navegador:

```
http://localhost:3000
```

---

# 🎯 Funcionalidades

## Películas

✔ Agregar películas  
✔ Editar películas  
✔ Eliminar películas  
✔ Listar películas  


## Búsqueda

✔ Buscar por título  
✔ Filtrar por género  


## Interfaz

✔ Diseño responsive  
✔ Bootstrap 5  
✔ Iconos  
✔ Modal  
✔ Toast de mensajes  


---

# 🔌 Endpoints API

## Obtener películas

```
GET /peliculas
```


## Buscar

```
GET /peliculas/buscar/:texto
```


## Contador

```
GET /peliculas/contador
```


## Crear

```
POST /peliculas
```


## Editar

```
PUT /peliculas/:id
```


## Eliminar

```
DELETE /peliculas/:id
```

---

# 👨‍💻 Autor

Proyecto Evaluacion3

Desarrollado con Node.js y MySQL.
