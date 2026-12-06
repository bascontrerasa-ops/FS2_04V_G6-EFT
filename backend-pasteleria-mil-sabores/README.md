# Backend API REST - Pasteleria Mil Sabores (DSY1104 Desarrollo Fullstack II)

Backend desarrollado con **Spring Boot 3.3**, **Java 17**, **Spring Data JPA**, **Spring Security + JWT** y **Swagger / OpenAPI 3**.

## Ejecucion rapida (Base de datos H2 precargada)
```bash
mvn spring-boot:run
```
- API Base URL: `http://localhost:8080/api/v1`
- Swagger UI: `http://localhost:8080/swagger-ui.html`
- Consola H2: `http://localhost:8080/h2-console`

## Ejecucion con MySQL 8
1. Ejecute el script `src/main/resources/schema-mysql.sql` en MySQL.
2. Configure usuario y clave en `src/main/resources/application-mysql.properties`.
3. Inicie con perfil MySQL:
```bash
mvn spring-boot:run -Dspring-boot.run.profiles=mysql
```

## Pruebas unitarias (JUnit 5)
```bash
mvn test
```
