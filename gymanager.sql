CREATE DATABASE IF NOT EXISTS gymmanager;
USE gymmanager;

CREATE TABLE IF NOT EXISTS Berletek (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nev VARCHAR(100),
    ar INT,
    ervenyesseg_napok INT
);

CREATE TABLE IF NOT EXISTS Vendeg (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nev VARCHAR(100),
    email VARCHAR(100),
    telefon VARCHAR(20),
    berlet_id INT,
    FOREIGN KEY (berlet_id) REFERENCES Berletek(id)
);

CREATE TABLE IF NOT EXISTS Edzok (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nev VARCHAR(100),
    email VARCHAR(100),
    telefon VARCHAR(20),
    szakterulet VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS Edzesek (
    id INT AUTO_INCREMENT PRIMARY KEY,
    edzo_id INT,
    tipus VARCHAR(100),
    datum DATE,
    kezdes TIME,
    idotartam INT,
    max_letszam INT,
    FOREIGN KEY (edzo_id) REFERENCES Edzok(id)
);

CREATE TABLE IF NOT EXISTS Foglalasok (
    id INT AUTO_INCREMENT PRIMARY KEY,
    vendeg_id INT,
    edzes_id INT,
    foglalas_datum DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (vendeg_id) REFERENCES Vendeg(id),
    FOREIGN KEY (edzes_id) REFERENCES Edzesek(id),
    UNIQUE (vendeg_id, edzes_id)
);