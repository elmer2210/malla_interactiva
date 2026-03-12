# Malla Interactiva - Carrera de Ciencias de Datos e IA

Aplicacion web interactiva para el seguimiento del progreso academico de la Carrera de Ciencias de Datos e Inteligencia Artificial de la Universidad Nacional de Chimborazo (UNACH).

## Demo

Abre `index.html` directamente en tu navegador. No requiere servidor ni instalacion.

## Caracteristicas

- **Seguimiento de progreso** - Visualiza materias completadas, creditos acumulados y semestre actual
- **Sistema de prerequisitos** - Bloquea materias hasta que sus prerequisitos esten aprobados
- **4 Certificaciones de especializacion**:
  - Investigacion Aplicada a CD e IA
  - Estadistica Aplicada a CD e IA
  - Analitica de Datos
  - Inteligencia Artificial Aplicada
- **Persistencia local** - El progreso se guarda automaticamente en el navegador (localStorage)
- **Diseno responsivo** - Compatible con escritorio, tablet y movil
- **Sin dependencias externas** - JavaScript vanilla puro, sin frameworks ni npm

## Estructura del proyecto

```
malla_interactiva/
├── index.html                        # Estructura HTML principal
├── app.js                            # Logica de la aplicacion
├── data.js                           # Datos del curriculo (39 materias, 4 certificaciones)
├── styles.css                        # Estilos y tema oscuro
└── MallaCurricularCienciaDatos.pdf   # Documento de referencia oficial
```

## Uso

1. Clona el repositorio o descarga los archivos
2. Abre `index.html` en cualquier navegador moderno
3. Haz clic en una materia para marcarla como completada
4. El progreso se guarda automaticamente

## Informacion del curriculo

| Dato | Valor |
|------|-------|
| Materias totales | 39 |
| Creditos requeridos | 120 |
| Semestres | 8 |
| Horas totales | 5,760 |

### Tipos de materias

| Codigo | Tipo |
|--------|------|
| FB | Formacion Basica |
| FT | Formacion Teorica |
| PP | Praxis Preprofesional |
| EMI | Epistemologia, Metodologia e Investigacion |
| CL | Comunicacion y Lenguaje |
| PR | Practicas |

## Tecnologias

- HTML5
- CSS3 (Grid, Flexbox, variables CSS, animaciones)
- JavaScript ES6+
- Font Awesome 6.5.1 (CDN)
- LocalStorage API

## Licencia

Uso academico - Universidad Nacional de Chimborazo (UNACH)
