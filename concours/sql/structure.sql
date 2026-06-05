CREATE DATABASE concours;

USE concours;

CREATE TABLE question (
    id INT AUTO_INCREMENT,
    ennonce VARCHAR(255),
    reponse VARCHAR(3),
    points INT CHECK (points >= 10 AND points <= 100),
    PRIMARY KEY (id)
) ENGINE = InnoDB;

INSERT INTO question (ennonce, reponse, points) VALUES
("Est-ce que la Terre est plus grande que Venus ?", "Oui", 10),
("Est-ce que la phobie des serpents est appelée Coulrophobie ?", "Non", 30),
("Est-ce que la vitesse du son est plus rapide que la vitesse de la lumière ?", "Non", 20),
("Est-ce que l'Ultime de FIzz est possède 120% de ratio AP max range ?"; "Oui", 80),
("Est-ce que K'Sante devrait être nerf ?", "Oui", 20),
("Est-ce que les musiques d'Undertale ont été composées par Lena Raine ?", "Non", 30),
("Est-ce que le soleil deviendras une supernova un jour ?", "Non", 100),
("Est-ce que le numéro du département du Bas-Rhin est le 67 ?", "Oui", 40),
("Est-ce que le renard gris possède 66 chromosomes ?", "Oui", 40),
("3x - 4 + 8 = 1 ?", "Faux", 20);

CREATE USER 'John-Pork'@'localhost' IDENTIFIED BY 'AIYGIWGWYAIYDIWDWY'

