
Bookit - Esteban obando

Este proyecto es una aplicación integral de reserva de citas. Utiliza un **Frontend** minimalista en React, un **Backend** robusto desarrollado en Spring Boot 3 (Java 21) y una base de datos **PostgreSQL**. Todo el ecosistema está orquestado con Docker, permitiendo una comunicación fluida y validada entre servicios.

Imágenes en Docker Hub

Las imágenes oficiales necesarias para el despliegue se encuentran disponibles en los siguientes enlaces:

  *  **Backend**: [esteban105/citas-back](https://hub.docker.com/repository/docker/esteban105/citas-back/general)
  *  **Frontend**: [esteban105/citas-front](https://hub.docker.com/repository/docker/esteban105/citas-front/general)



Instrucción de Ejecución

Para levantar la infraestructura completa en segundos, solo necesitas descargar el archivo `docker-compose.yml` y ejecutar el siguiente comando en tu terminal:

docker compose up -d



Enlaces de Acceso

Una vez que el despliegue finalice, puedes interactuar con el sistema en:

  **Frontend (Aplicación)**: [http://localhost]
  **Prueba de Salud (Backend)**: [http://localhost/health]
