-- Modelo Relacional Pasteleria Mil Sabores (DSY1104 - 5 Tablas Principales)
CREATE DATABASE IF NOT EXISTS pasteleria_mil_sabores CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE pasteleria_mil_sabores;

CREATE TABLE IF NOT EXISTS categoria (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    descripcion VARCHAR(300)
);

CREATE TABLE IF NOT EXISTS producto (
    codigo VARCHAR(30) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion VARCHAR(500),
    origen VARCHAR(300),
    precio DECIMAL(10,2) NOT NULL,
    precio_anterior DECIMAL(10,2),
    en_oferta BOOLEAN DEFAULT FALSE,
    stock INT NOT NULL,
    stock_critico INT DEFAULT 5,
    tipo_torta VARCHAR(50),
    personalizable BOOLEAN DEFAULT FALSE,
    imagen VARCHAR(500),
    categoria_id BIGINT NOT NULL,
    CONSTRAINT fk_producto_categoria FOREIGN KEY (categoria_id) REFERENCES categoria(id)
);

CREATE TABLE IF NOT EXISTS usuario (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    run VARCHAR(9) NOT NULL UNIQUE,
    nombre VARCHAR(50) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    correo VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    fecha_nacimiento DATE,
    rol VARCHAR(20) NOT NULL,
    region VARCHAR(120),
    comuna VARCHAR(120),
    direccion VARCHAR(300) NOT NULL,
    codigo_promo VARCHAR(40)
);

CREATE TABLE IF NOT EXISTS boleta (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    codigo_orden VARCHAR(30) NOT NULL UNIQUE,
    fecha_creacion DATETIME NOT NULL,
    fecha_entrega DATE,
    cliente_nombre VARCHAR(150) NOT NULL,
    cliente_correo VARCHAR(100) NOT NULL,
    direccion_entrega VARCHAR(350) NOT NULL,
    indicaciones VARCHAR(300),
    estado VARCHAR(40) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    descuento DECIMAL(10,2) NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    usuario_id BIGINT,
    CONSTRAINT fk_boleta_usuario FOREIGN KEY (usuario_id) REFERENCES usuario(id)
);

CREATE TABLE IF NOT EXISTS detalle_boleta (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    boleta_id BIGINT NOT NULL,
    producto_codigo VARCHAR(30) NOT NULL,
    nombre_producto VARCHAR(100) NOT NULL,
    precio_unitario DECIMAL(10,2) NOT NULL,
    cantidad INT NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    tamano VARCHAR(50),
    mensaje_personalizado VARCHAR(120),
    CONSTRAINT fk_detalle_boleta FOREIGN KEY (boleta_id) REFERENCES boleta(id) ON DELETE CASCADE,
    CONSTRAINT fk_detalle_producto FOREIGN KEY (producto_codigo) REFERENCES producto(codigo)
);
