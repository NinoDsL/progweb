CREATE DATABASE concours;

CREATE TABLE question (
    id INT AUTO_INCREMENT,
    ennonce VARCHAR(255)
    reponse VARCHAR(3),
    points INT CHECK (points >= 10 AND points <= 100),
    PRIMARY KEY (id)
) ENGINE = InnoDB;
