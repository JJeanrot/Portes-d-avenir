INSERT INTO departement (nom, address) VALUES
                                           ('Informatique', '19 Avenue du Maréchal Juin, 90000 Belfort'),
                                           ('Génie Civil', '19 Avenue du Maréchal Juin, 90000 Belfort'),
                                           ('Réseaux et Télécommunications', '4 Place Tharradin, 25200 Montbéliard');

INSERT INTO organisateur (id_organisateur, departement_id) VALUES
(1, 1),
(2, 2),
(3, 3);

INSERT INTO evenement (nom, image, date_event, departement_id, organisateur_id, valide) VALUES
-- Informatique (Belfort)
('Journée Portes Ouvertes Informatique', 'jpo_informatique.jpg', '2026-12-05 09:00:00', 1, 1, true),
('Portes Ouvertes Informatique - Session lycéens', 'jpo_informatique_lyceens.jpg', '2027-02-06 13:30:00', 1, 1, false),

-- Génie Civil (Belfort)
('Journée Portes Ouvertes Génie Civil', 'jpo_genie_civil.jpg', '2026-12-12 09:00:00', 2, 2, true),
('Portes Ouvertes Génie Civil - Visite des laboratoires', 'jpo_genie_civil_labos.jpg', '2027-01-30 14:00:00', 2, 2, false),

-- Réseaux et Télécoms (Montbéliard)
('Journée Portes Ouvertes Réseaux et Télécoms', 'jpo_reseaux_telecoms.jpg', '2026-12-05 10:00:00', 3, 3, true),
('Portes Ouvertes Réseaux et Télécoms - Découverte des formations', 'jpo_reseaux_formations.jpg', '2027-03-06 09:30:00', 3, 3, false);





SELECT e.id_evenement, e.nom as nom_evenement, e.image, e.date_event, e.valide, d.nom as nom_departement
FROM evenement e JOIN departement d ON e.departement_id = d.id_departement;

INSERT INTO categorie_materiel (nom) VALUES
('Mobilier'),
('Informatique'),
('Audiovisuel');

INSERT INTO materiel (categorie_materiel_id, nom, quantite, departement_id) VALUES
-- Informatique (departement 1)
(2, 'Ordinateur portable', 20, 1),
(1, 'Table', 15, 1),
(1, 'Chaise', 100, 1),
(3, 'Vidéoprojecteur', 4, 1),
(2, 'Multiprise 6 ports', 12, 1),
-- Génie Civil (departement 2)
(1, 'Table', 12, 2),
(1, 'Chaise', 80, 2),
(2, 'Ordinateur portable', 6, 2),
(1, 'Panneau d\'affichage', 8, 2),
-- Réseaux et Télécoms (departement 3)
(2, 'Ordinateur portable', 15, 3),
(1, 'Table', 10, 3),
(1, 'Chaise', 60, 3),
(3, 'Micro sans fil', 3, 3);

INSERT INTO reservation_materiel (evenement_id, materiel_id, quantite) VALUES
(1, 1, 10),
(1, 2, 6),
(1, 3, 40),
(1, 4, 2),
(2, 1, 8),
(2, 2, 4),
(2, 3, 30),
(3, 6, 8),
(3, 7, 50),
(3, 8, 3),
(4, 6, 5),
(4, 7, 30),
(5, 10, 8),
(5, 11, 6),
(5, 12, 40),
(5, 13, 2),
(6, 10, 5),
(6, 11, 4),
(6, 12, 30);

