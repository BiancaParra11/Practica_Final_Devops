# Práctica Final DevOps: CI/CD con GitHub Actions

## Descripción

Este proyecto consiste en una aplicación web sencilla desarrollada con **Node.js**, cuyo propósito es poner en práctica los conocimientos adquiridos durante el curso de DevOps.

La aplicación muestra un mensaje de bienvenida (*Hola Mundo*) y una breve explicación sobre DevOps y CI/CD.

El objetivo principal es implementar un flujo de integración y despliegue continuo (CI/CD) que automatice las pruebas, la construcción de imágenes Docker y la publicación de la aplicación en producción.

## Tecnologías utilizadas

- **Node.js:** entorno de ejecución utilizado para desarrollar la aplicación.
- **Git y GitHub:** control de versiones y alojamiento del código fuente.
- **Node.js Test Runner:** ejecución de pruebas unitarias mediante `node:test` y `node:assert`.
- **Docker:** creación de una imagen para contenerizar la aplicación.
- **Docker Hub:** almacenamiento y publicación de la imagen Docker.
- **GitHub Actions:** automatización del proceso CI/CD.
- **Render:** plataforma utilizada para desplegar la aplicación en producción.

## Estructura del proyecto

```text
Practica_Final_Devops/
│
├── .github/
│   └── workflows/
│       └── ci-cd.yml
│
├── test/
│   └── app.test.js
│
├── app.js
├── Dockerfile
├── package.json
├── package-lock.json
└── README.md
```

## Funcionamiento de la aplicación

La aplicación utiliza el módulo HTTP nativo de Node.js para crear un servidor web.

Al ejecutarse, muestra una página HTML con:

- Un mensaje de bienvenida: ¡Hola Mundo!
- El título de la práctica final de DevOps.
- Una breve explicación sobre la integración y el despliegue continuo.

## Instalación y ejecución local

Para ejecutar el proyecto en un entorno local, es necesario tener instalado Node.js y Git.

**1. Clonar el repositorio**

```bash
git clone https://github.com/BiancaParra11/Practica_Final_Devops.git
```

**2. Entrar en la carpeta del proyecto**

```bash
cd Practica_Final_Devops
```

**3. Instalar las dependencias**

```bash
npm install
```

**4. Ejecutar la aplicación**

```bash
npm start
```

La aplicación estará disponible en:

```text
http://localhost:3000
```

## Pruebas unitarias

El proyecto incorpora pruebas unitarias utilizando las herramientas nativas de Node.js:

- `node:test`: permite definir y ejecutar las pruebas.
- `node:assert`: permite verificar los resultados esperados.

Las pruebas comprueban que:

- El servidor responda correctamente con código HTTP 200.
- El contenido tenga la codificación UTF-8.
- La página devuelva el mensaje esperado.
- Se admitan correctamente los caracteres especiales.

Para ejecutar las pruebas:

```bash
npm test
```

## Contenerización con Docker

Se creó un archivo `Dockerfile` que permite construir una imagen de la aplicación utilizando Node.js 22 sobre Alpine Linux.

La imagen contiene los archivos necesarios para ejecutar el servidor y utiliza las dependencias de producción.

Para construir la imagen localmente:

```bash
docker build -t practica-final-devops .
```

## Automatización CI/CD con GitHub Actions

Se configuró un workflow en:

```text
.github/workflows/ci-cd.yml
```

El proceso se ejecuta automáticamente cuando se realiza un `push` a la rama `main`. También permite la ejecución manual mediante `workflow_dispatch`.

El pipeline realiza las siguientes actividades:

1. **Descarga del repositorio:** obtiene el código fuente desde GitHub.
2. **Configuración de Node.js:** prepara el entorno de ejecución utilizando Node.js 22.
3. **Instalación de dependencias:** instala las dependencias necesarias mediante `npm ci`.
4. **Pruebas unitarias:** ejecuta `npm test` para verificar el funcionamiento de la aplicación.
5. **Autenticación en Docker Hub:** utiliza los secretos configurados en GitHub para iniciar sesión.
6. **Construcción de la imagen:** utiliza Docker Buildx para construir la imagen de la aplicación.
7. **Publicación en Docker Hub:** sube la imagen generada al repositorio correspondiente.
8. **Despliegue en Render:** solicita automáticamente un nuevo despliegue mediante un Deploy Hook.

El proceso de publicación y despliegue depende de que las etapas anteriores finalicen correctamente.

## Configuración de secretos

Para permitir la comunicación entre GitHub Actions, Docker Hub y Render, se utilizan los siguientes secretos en la configuración del repositorio:

| Secreto | Descripción |
|---|---|
| `DOCKERHUB_USERNAME` | Usuario de Docker Hub. |
| `DOCKERHUB_TOKEN` | Token de acceso de Docker Hub. |
| `RENDER_DEPLOY_HOOK_URL` | URL del Deploy Hook de Render. |

Estas credenciales se almacenan en GitHub Secrets para evitar incluir información sensible directamente en el código fuente.

## Resultado esperado

Al finalizar el proceso, se obtiene:

- Una aplicación web funcional.
- Pruebas unitarias automatizadas.
- Una imagen Docker construida y publicada.
- Un pipeline CI/CD ejecutado mediante GitHub Actions.
- Una aplicación desplegada en producción mediante Render.

## Enlaces del proyecto

- **Repositorio GitHub:** [Practica_Final_Devops](https://github.com/BiancaParra11/Practica_Final_Devops)
- **Docker Hub:** [Ver imagen Docker](https://hub.docker.com/r/bianchi11/practica-final-devops)
- **Aplicación en producción:** [Visitar aplicación](https://practicafinal-devops-klxp.onrender.com/)

---

**Práctica Final DevOps – CI/CD con GitHub Actions**