drop table if exists reservation_materiel;
drop table if exists materiel;
drop table if exists categorie_materiel;
drop table if exists inscription;
drop table if exists benevole;
drop table if exists evenement;
drop table if exists organisateur;
drop table if exists departement;


create table departement(
    id_departement int primary key AUTO_INCREMENT,
    nom varchar(255),
    address varchar(255)
);

create table organisateur(
    id_organisateur int primary key AUTO_INCREMENT,
    departement_id int,
    foreign key (departement_id) references departement(id_departement)
);

create table evenement(
    id_evenement int primary key AUTO_INCREMENT,
    nom varchar(255),
    image varchar(255),
    date_event DATETIME,
    departement_id int,
    organisateur_id int,
    valide boolean default false,
    foreign key evenement(departement_id) references departement(id_departement),
    foreign key (organisateur_id) references organisateur(id_organisateur)
);

create table benevole(
    id_benevole int primary key AUTO_INCREMENT,
    departement_id int,
    foreign key (departement_id) references departement(id_departement)
);

create table inscription(
    benevole_id int,
    evenement_id int,
    primary key (benevole_id, evenement_id),
    foreign key (benevole_id) references benevole(id_benevole),
    foreign key (evenement_id) references evenement(id_evenement)
);

create table categorie_materiel(
    id_categorie_materiel int primary key AUTO_INCREMENT,
    nom varchar(255)
);

create table materiel(
    id_materiel int primary key AUTO_INCREMENT,
    categorie_materiel_id int,
    nom varchar(255),
    quantite int,
    departement_id int,
    foreign key (categorie_materiel_id) references categorie_materiel(id_categorie_materiel),
    foreign key (departement_id) references departement(id_departement)
);

create table reservation_materiel(
    evenement_id int,
    materiel_id int,
    quantite int,
    primary key (evenement_id, materiel_id),
    foreign key (evenement_id) references evenement(id_evenement),
    foreign key (materiel_id) references materiel(id_materiel)
);

