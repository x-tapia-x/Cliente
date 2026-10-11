"use strict";

window.DEV_REFERENCE_TOPICS = window.DEV_REFERENCE_TOPICS || {};

window.DEV_REFERENCE_TOPICS.git = {
    id: "git",
    title: "Git y GitHub",
    category: "HERRAMIENTAS",
    description: "Control de versiones, repositorios, ramas, GitHub y trabajo colaborativo.",
    sections: [
        {
            id: "git-fundamentos",
            title: "1. Fundamentos de Git",
            subsections: [
                {
                    title: "¿Qué son Git y GitHub?",
                    code: `# Git
# Sistema de control de versiones distribuido.

# GitHub
# Plataforma para alojar repositorios Git en internet.`,
                    paragraphs: [
                        "Git registra los cambios de un proyecto y permite recuperar versiones anteriores.",
                        "GitHub permite almacenar repositorios remotos y colaborar con otras personas.",
                        "Git funciona localmente; GitHub es un servicio online que puede utilizarse con Git."
                    ]
                },
                {
                    title: "Instalación y comprobación",
                    code: `git --version`,
                    paragraphs: [
                        "Muestra la versión de Git instalada.",
                        "Si el comando no se reconoce, instala Git desde https://git-scm.com/."
                    ]
                },
                {
                    title: "Configuración inicial",
                    code: `git config --global user.name "Tu Nombre"
git config --global user.email "tu@email.com"

git config --global --list`,
                    paragraphs: [
                        "user.name establece el nombre asociado a los commits.",
                        "user.email establece el correo asociado a los commits.",
                        "La opción --global aplica la configuración a todos los repositorios del usuario."
                    ]
                }
            ]
        },
        {
            id: "git-repositorios",
            title: "2. Repositorios",
            subsections: [
                {
                    title: "Crear un repositorio",
                    code: `mkdir mi-proyecto
cd mi-proyecto

git init
git status`,
                    paragraphs: [
                        "git init convierte la carpeta actual en un repositorio Git.",
                        "git status muestra el estado de los archivos.",
                        "Git crea una carpeta interna llamada .git para almacenar el historial y la configuración del repositorio."
                    ]
                },
                {
                    title: "Clonar un repositorio",
                    code: `git clone https://github.com/usuario/proyecto.git

cd proyecto`,
                    paragraphs: [
                        "git clone descarga una copia de un repositorio remoto, incluido su historial.",
                        "Sustituye la URL de ejemplo por la dirección real del repositorio."
                    ]
                },
                {
                    title: "Consultar el estado",
                    code: `git status
git status --short`,
                    paragraphs: [
                        "Muestra archivos modificados, preparados para commit y sin seguimiento.",
                        "La opción --short presenta un resumen más compacto."
                    ]
                }
            ]
        },
        {
            id: "git-cambios",
            title: "3. Cambios y commits",
            subsections: [
                {
                    title: "Preparar archivos",
                    code: `git add index.html
git add css/
git add .`,
                    paragraphs: [
                        "git add prepara los cambios para el siguiente commit.",
                        "Puedes indicar un archivo, una carpeta o usar el punto para añadir los cambios del directorio actual y sus subdirectorios.",
                        "Antes de usar git add ., comprueba git status para evitar incluir archivos que no quieras guardar."
                    ]
                },
                {
                    title: "Guardar un commit",
                    code: `git commit -m "Crear estructura inicial del proyecto"`,
                    paragraphs: [
                        "Un commit registra una instantánea de los cambios preparados.",
                        "Utiliza mensajes breves y descriptivos, preferiblemente indicando qué cambia."
                    ]
                },
                {
                    title: "Consultar el historial",
                    code: `git log
git log --oneline
git log --oneline --graph --all`,
                    paragraphs: [
                        "git log muestra el historial de commits.",
                        "La opción --oneline resume cada commit en una línea.",
                        "La combinación --graph --all permite visualizar las ramas y sus historiales."
                    ]
                },
                {
                    title: "Comparar cambios",
                    code: `git diff
git diff --staged
git diff HEAD`,
                    paragraphs: [
                        "git diff muestra cambios todavía no preparados.",
                        "git diff --staged muestra los cambios preparados para el commit.",
                        "git diff HEAD compara los cambios del directorio de trabajo y del área de preparación con el último commit."
                    ]
                }
            ]
        },
        {
            id: "git-github",
            title: "4. Conectar Git con GitHub",
            subsections: [
                {
                    title: "Añadir un repositorio remoto",
                    code: `git remote add origin https://github.com/usuario/proyecto.git

git remote -v`,
                    paragraphs: [
                        "origin es el nombre convencional del repositorio remoto principal.",
                        "git remote -v muestra las direcciones configuradas para descargar y subir cambios.",
                        "Cambia la URL de ejemplo por la de tu propio repositorio."
                    ]
                },
                {
                    title: "Subir un proyecto por primera vez",
                    code: `git branch -M main
git push -u origin main`,
                    paragraphs: [
                        "git branch -M main establece el nombre de la rama actual como main.",
                        "git push envía los commits al repositorio remoto.",
                        "La opción -u establece la rama remota de seguimiento para futuros push y pull.",
                        "Si el repositorio remoto ya contiene commits que no tienes localmente, puede ser necesario sincronizarlo antes."
                    ]
                },
                {
                    title: "Autenticación",
                    code: `# Comprueba la configuración remota
git remote -v

# Si utilizas GitHub CLI:
gh auth login
gh auth status`,
                    paragraphs: [
                        "GitHub no admite la contraseña normal de la cuenta como autenticación Git por HTTPS.",
                        "Puedes autenticarte mediante GitHub CLI, un gestor de credenciales o claves SSH.",
                        "No guardes tokens, contraseñas ni claves privadas dentro del código del proyecto."
                    ]
                }
            ]
        },
        {
            id: "git-sincronizacion",
            title: "5. Sincronización",
            subsections: [
                {
                    title: "Enviar cambios",
                    code: `git add .
git commit -m "Actualizar contenido"
git push`,
                    paragraphs: [
                        "Flujo habitual: preparar los cambios, crear un commit y enviarlo al remoto.",
                        "git push envía los commits locales que todavía no están publicados en la rama remota."
                    ]
                },
                {
                    title: "Descargar e integrar cambios",
                    code: `git pull`,
                    paragraphs: [
                        "git pull descarga cambios del remoto y los integra en la rama actual.",
                        "Puede realizar una integración mediante merge o rebase según la configuración y los argumentos utilizados.",
                        "Comprueba que estás en la rama correcta antes de ejecutar el comando."
                    ]
                },
                {
                    title: "Descargar sin integrar",
                    code: `git fetch
git status
git log --oneline --all --graph`,
                    paragraphs: [
                        "git fetch actualiza la información de las ramas remotas sin integrar sus cambios en la rama actual.",
                        "Es útil para revisar lo que ha cambiado antes de decidir cómo sincronizarlo."
                    ]
                }
            ]
        },
        {
            id: "git-ramas",
            title: "6. Ramas",
            subsections: [
                {
                    title: "Consultar y crear ramas",
                    code: `git branch
git branch nueva-funcionalidad
git switch nueva-funcionalidad`,
                    paragraphs: [
                        "Una rama permite desarrollar cambios de forma independiente.",
                        "git branch sin argumentos muestra las ramas locales.",
                        "git branch crea una rama; git switch cambia a ella."
                    ]
                },
                {
                    title: "Crear y cambiar de rama",
                    code: `git switch -c nueva-funcionalidad`,
                    paragraphs: [
                        "Crea una rama nueva y cambia a ella en un solo comando."
                    ]
                },
                {
                    title: "Fusionar ramas",
                    code: `git switch main
git merge nueva-funcionalidad`,
                    paragraphs: [
                        "Cambia a la rama que recibirá los cambios y ejecuta git merge.",
                        "Git puede crear un commit de merge o avanzar la rama directamente si es posible.",
                        "Resuelve los conflictos, si aparecen, antes de completar la fusión."
                    ]
                },
                {
                    title: "Eliminar ramas",
                    code: `git branch -d nueva-funcionalidad
git branch -D rama-local`,
                    paragraphs: [
                        "git branch -d elimina una rama local que Git considera integrada.",
                        "git branch -D fuerza la eliminación de una rama local, incluso si contiene cambios no integrados. Úsalo con precaución.",
                        "Estos comandos no eliminan por sí mismos una rama del remoto."
                    ]
                }
            ]
        },
        {
            id: "git-conflictos",
            title: "7. Conflictos",
            subsections: [
                {
                    title: "Reconocer un conflicto",
                    code: `<<<<<<< HEAD
Código de la rama actual
=======
Código de la otra rama
>>>>>>> otra-rama`,
                    paragraphs: [
                        "Un conflicto aparece cuando Git no puede combinar automáticamente determinados cambios.",
                        "Los marcadores delimitan las versiones enfrentadas. No son código que deba conservarse en el archivo final."
                    ]
                },
                {
                    title: "Resolver un conflicto",
                    code: `# 1. Edita el archivo y conserva el contenido correcto.
# 2. Elimina los marcadores de conflicto.
git add archivo-conflictivo

# Si el conflicto procede de un merge:
git commit`,
                    paragraphs: [
                        "Abre el archivo afectado y decide qué contenido debe quedar.",
                        "Elimina los marcadores y comprueba que el resultado funciona.",
                        "Después de git add, completa el merge con git commit si Git no lo ha finalizado automáticamente.",
                        "Si el conflicto procede de un rebase, continúa con git rebase --continue en lugar de crear manualmente un commit de merge."
                    ]
                },
                {
                    title: "Cancelar una operación",
                    code: `git merge --abort
git rebase --abort`,
                    paragraphs: [
                        "Cancela un merge o rebase en curso cuando sea posible.",
                        "Antes de iniciar estas operaciones, guarda o respalda los cambios sin commit para evitar pérdidas."
                    ]
                }
            ]
        },
        {
            id: "git-deshacer",
            title: "8. Deshacer cambios",
            subsections: [
                {
                    title: "Descartar cambios locales",
                    code: `git restore archivo.txt
git restore .`,
                    paragraphs: [
                        "Descarta modificaciones no preparadas y recupera el contenido del último estado registrado.",
                        "Estos cambios pueden perderse definitivamente si no tienes una copia."
                    ]
                },
                {
                    title: "Quitar archivos del área de preparación",
                    code: `git restore --staged archivo.txt
git restore --staged .`,
                    paragraphs: [
                        "Retira cambios del área de preparación sin descartar las modificaciones del archivo."
                    ]
                },
                {
                    title: "Revertir un commit",
                    code: `git revert ID_DEL_COMMIT`,
                    paragraphs: [
                        "Crea un nuevo commit que revierte los cambios de otro commit.",
                        "Suele ser una opción segura para deshacer cambios que ya se han compartido."
                    ]
                },
                {
                    title: "Restablecer el historial",
                    code: `git reset --soft HEAD~1
git reset --mixed HEAD~1
git reset --hard HEAD~1`,
                    paragraphs: [
                        "git reset --soft mueve HEAD y conserva los cambios preparados.",
                        "git reset --mixed mueve HEAD y deja los cambios en el directorio de trabajo; es el modo predeterminado.",
                        "git reset --hard también descarta los cambios de los archivos afectados. Puede provocar pérdida de trabajo.",
                        "No utilices reset para reescribir historial compartido sin coordinarlo con el equipo."
                    ]
                }
            ]
        },
        {
            id: "git-colaboracion",
            title: "9. Trabajo colaborativo",
            subsections: [
                {
                    title: "Archivo .gitignore",
                    code: `# Dependencias
node_modules/

# Variables de entorno
.env
.env.*

# Archivos temporales
*.log
*.tmp

# Configuración local de editores
.vscode/

# Dependencias de PHP
/vendor/`,
                    paragraphs: [
                        "Crea un archivo llamado .gitignore en la raíz del repositorio.",
                        "Define qué archivos y carpetas debe ignorar Git.",
                        "Un archivo que ya está siendo seguido por Git no deja de estarlo simplemente por añadirlo a .gitignore.",
                        "No ignores automáticamente archivos de configuración que el proyecto necesita para funcionar."
                    ]
                },
                {
                    title: "Pull Requests",
                    code: `# Flujo habitual
git switch -c mejora-interfaz
git add .
git commit -m "Mejorar interfaz"
git push -u origin mejora-interfaz`,
                    paragraphs: [
                        "Una Pull Request permite proponer cambios de una rama para su revisión e integración en otra.",
                        "Después de subir la rama, abre la Pull Request desde GitHub.",
                        "Es habitual utilizarla para revisar código, comentar modificaciones y ejecutar comprobaciones antes de fusionar."
                    ]
                },
                {
                    title: "Issues",
                    code: `# Ejemplos de Issues
# - Corregir error del formulario
# - Añadir validación de correo
# - Mejorar diseño responsive`,
                    paragraphs: [
                        "Los Issues sirven para registrar errores, tareas, mejoras y propuestas.",
                        "Puedes enlazar commits y Pull Requests con los Issues para seguir el trabajo."
                    ]
                },
                {
                    title: "README.md",
                    code: `# Mi proyecto

## Descripción
Breve explicación del proyecto.

## Tecnologías
- HTML
- CSS
- JavaScript

## Instalación
Instrucciones para ejecutar el proyecto.

## Uso
Cómo utilizar la aplicación.`,
                    paragraphs: [
                        "El README presenta el proyecto y explica cómo instalarlo, ejecutarlo y utilizarlo.",
                        "Incluye los requisitos, comandos necesarios y cualquier configuración importante."
                    ]
                }
            ]
        },
        {
            id: "git-flujo",
            title: "10. Flujo de trabajo habitual",
            subsections: [
                {
                    title: "Trabajar en un proyecto existente",
                    code: `git switch main
git pull

git switch -c nueva-funcionalidad

# Edita los archivos
git status
git diff

git add .
git commit -m "Añadir nueva funcionalidad"
git push -u origin nueva-funcionalidad`,
                    paragraphs: [
                        "Primero actualiza la rama principal.",
                        "Crea una rama para trabajar de forma independiente.",
                        "Revisa los cambios, prepara los archivos y crea el commit.",
                        "Sube la rama y abre una Pull Request si el proyecto utiliza revisión de código."
                    ]
                },
                {
                    title: "Subir un proyecto local nuevo",
                    code: `git init
git add .
git commit -m "Primer commit"

git branch -M main
git remote add origin https://github.com/usuario/proyecto.git
git push -u origin main`,
                    paragraphs: [
                        "Crea previamente un repositorio vacío en GitHub y sustituye la URL de ejemplo.",
                        "Si ya existe un remoto, compruébalo con git remote -v antes de añadirlo.",
                        "Si el remoto tiene contenido propio, sincroniza los historiales antes de intentar subir los cambios."
                    ]
                },
                {
                    title: "Comandos de consulta rápida",
                    code: `git status
git branch
git remote -v
git log --oneline
git diff
git diff --staged`,
                    paragraphs: [
                        "Estos comandos permiten revisar el estado del repositorio, las ramas, los remotos, el historial y los cambios."
                    ]
                }
            ]
        }
    ]
};

console.info("Temario Git y GitHub cargado correctamente.");