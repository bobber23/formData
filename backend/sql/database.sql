CREATE DATABASE konyvek
DEFAULT CHARACTER SET utf8
COLLATE utf8_hungarian_ci;

USE konyvek;

CREATE TABLE konyvtabla(
    id INT AUTO_INCREMENT PRIMARY KEY,
    cim VARCHAR(67) NOT NULL,
    szerzo VARCHAR(67) NOT NULL,
    kiado VARCHAR(67) NOT NULL,
    kiadas_eve INT NOT NULL,
    oldalak_szama INT NOT NULL,
    mufaj VARCHAR(67) NOT NULL,
    ar INT NOT NULL  
);