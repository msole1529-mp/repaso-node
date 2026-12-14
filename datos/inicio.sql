CREATE DATABASE IF NOT EXISTS inventario_db;
USE inventario_db;

CREATE TABLE IF NOT EXISTS equipo(

  id INT UTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100)NOT NULL,
  estado VARCHAR(50) NOT NULL
);

INSERT INTO equipos (nombre, estado) VALUES
('servidor Rack 01 -Rancagua', 'Operativo'),
('Switch Core L3', 'Operativo'),
('Firewall Perimetral', 'En mantencion');


