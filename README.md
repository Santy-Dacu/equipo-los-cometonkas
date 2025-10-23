# Proyecto Web en Equipo — Competencia de Equipos

## Integrantes
- **Persona 1 (D'Acunti Santino):** HTML  
- **Persona 2 (Bustamante Luca):** CSS  
- **Persona 3 (Saad Ignacio):** JavaScript  

---

## Objetivo
Armar una página web completa trabajando entre tres personas, cada una con su parte (HTML, CSS y JS).  
El proyecto se organiza usando **ramas de Git** para que cada uno trabaje sin pisar el código del otro, y al final se une todo en la rama principal `main`.

---

## Estructura del Proyecto
```
mi-pagina-web/
├── index.html      ← Persona 1 (estructura y contenido)
├── styles.css      ← Persona 2 (estilos y colores)
├── script.js       ← Persona 3 (funcionalidad e interactividad)
└── README.md       ← Explicación general del trabajo
```

---

## Flujo de Trabajo en Git

### Persona 1 — HTML
**Rama:** `feature/html`  
**Tareas:**
1. Crear `index.html` con la estructura básica.  
2. Agregar header con el título y menú de navegación.  
3. Crear las secciones principales (about, servicios, contacto).  
4. Agregar el footer con redes o información de contacto.

**Comandos más usados:**
```bash
git checkout -b feature/html
git add index.html
git commit -m "HTML terminado"
git push origin feature/html
git checkout main
git merge feature/html
git push origin main
```

---

### Persona 2 — CSS
**Rama:** `feature/css`  
**Tareas:**
1. Crear `styles.css` y conectarlo al HTML.  
2. Darle estilo al header (colores, fuentes, alineación).  
3. Diseñar las secciones (cards, botones, márgenes, etc).  
4. Estilos del footer y diseño responsive.

**Comandos más usados:**
```bash
git checkout -b feature/css
git add styles.css
git commit -m "Estilos CSS listos"
git push origin feature/css
git checkout main
git pull origin main
git merge feature/css
git push origin main
```

---

### Persona 3 — JavaScript
**Rama:** `feature/javascript`  
**Tareas:**
1. Crear `script.js` y conectarlo al HTML.  
2. Hacer que el header cambie de color al hacer scroll.  
3. Agregar un botón con una acción (alerta o cambio de texto).  
4. Validar el formulario para que no se envíe vacío.

**Comandos más usados:**
```bash
git checkout -b feature/javascript
git add script.js
git commit -m "Funciones JS listas"
git push origin feature/javascript
git checkout main
git pull origin main
git merge feature/javascript
git push origin main
```

---

## Resultado Final
Cuando se une todo, la rama `main` tiene:
- `index.html` (estructura y contenido)  
- `styles.css` (diseño y estilo)  
- `script.js` (interactividad)  
- `README.md` (explicación del proyecto) 
