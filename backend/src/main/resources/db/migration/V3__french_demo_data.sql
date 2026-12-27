-- Translates the demo data of V2 into French, the working language at Sfax-Thyna airport.
-- V2 has already run, so it must not be edited: a new migration makes the change.
-- Every UPDATE also checks the ORIGINAL text, so anything a user has changed since is left alone.

-- Zones
UPDATE zones SET name = 'Aérogare - Départs', description = 'Hall d''enregistrement, salle d''embarquement et portes' WHERE name = 'Terminal - Departures';
UPDATE zones SET name = 'Aérogare - Arrivées', description = 'Hall d''arrivée, contrôle des passeports et livraison des bagages' WHERE name = 'Terminal - Arrivals';
UPDATE zones SET name = 'Contrôle de sûreté', description = 'Inspection-filtrage des passagers et des bagages cabine' WHERE name = 'Security Checkpoint';
UPDATE zones SET name = 'Zone de tri bagages', description = 'Tri et contrôle des bagages de soute' WHERE name = 'Baggage Handling Area';
UPDATE zones SET name = 'Aire de trafic', description = 'Postes de stationnement et matériel d''assistance au sol' WHERE name = 'Apron';
UPDATE zones SET name = 'Piste 15/33 et voies de circulation', description = 'Piste, voies de circulation et balisage lumineux' WHERE name = 'Runway 15/33 & Taxiways';
UPDATE zones SET name = 'Bloc technique', description = 'Systèmes de la tour de contrôle et centrale électrique' WHERE name = 'Technical Block';
UPDATE zones SET name = 'Accès et parking', description = 'Route d''accès et parking public' WHERE name = 'Landside & Car Park';

-- Equipment
UPDATE equipment SET name = 'Convoyeur d''enregistrement CI-01' WHERE name = 'Check-in Conveyor CI-01';
UPDATE equipment SET name = 'Climatisation salle d''embarquement AHU-1' WHERE name = 'Departure Lounge HVAC AHU-1';
UPDATE equipment SET name = 'Écran d''information des vols FIDS-DEP' WHERE name = 'Flight Information Display FIDS-DEP';
UPDATE equipment SET name = 'Appareil à rayons X passagers PSX-1' WHERE name = 'Passenger Screening X-ray PSX-1';
UPDATE equipment SET name = 'Portique détecteur de métaux WTMD-1' WHERE name = 'Walk-through Metal Detector WTMD-1';
UPDATE equipment SET name = 'Tapis de livraison bagages RC-1' WHERE name = 'Reclaim Carousel RC-1';
UPDATE equipment SET name = 'Convoyeur de tri bagages HBS-1' WHERE name = 'Hold Baggage Sorting Conveyor HBS-1';
UPDATE equipment SET name = 'Appareil à rayons X soute HBX-1' WHERE name = 'Hold Baggage X-ray HBX-1';
UPDATE equipment SET name = 'Groupe de parc GPU-2' WHERE name = 'Ground Power Unit GPU-2';
UPDATE equipment SET name = 'Escalier passagers PS-3' WHERE name = 'Passenger Boarding Stairs PS-3';
UPDATE equipment SET name = 'Balisage de bord de piste 15/33' WHERE name = 'Runway 15/33 Edge Lighting';
UPDATE equipment SET name = 'PAPI piste 33' WHERE name = 'PAPI Runway 33';
UPDATE equipment SET name = 'Groupe électrogène GEN-1' WHERE name = 'Standby Generator GEN-1';
UPDATE equipment SET name = 'Barrière d''entrée parking P1' WHERE name = 'Car Park Entry Barrier P1';

-- Fault tickets
UPDATE tickets SET title = 'L''escalier passagers PS-3 ne se lève plus', description = 'Le vérin hydraulique s''arrête à mi-course. Poste desservi avec un autre escalier.' WHERE title = 'Boarding stairs PS-3 will not lift';
UPDATE tickets SET title = 'Le tapis de l''appareil à rayons X se bloque', description = 'Le tapis s''arrête tous les 10 à 15 bacs. File d''attente aux heures de pointe.' WHERE title = 'Screening X-ray belt jams';
UPDATE tickets SET title = 'Bruit de frottement sur le tapis RC-1', description = 'Bruit important près du moteur, le tapis fonctionne encore.' WHERE title = 'Reclaim carousel RC-1 grinding noise';
UPDATE tickets SET title = 'Surchauffe du moteur du convoyeur HBS-1', description = 'Alarme de température du moteur déclenchée deux fois cette semaine.' WHERE title = 'Sorting conveyor HBS-1 motor overheating';
UPDATE tickets SET title = 'Bande du convoyeur HBS-1 désalignée', description = 'Des bagages tombent dans la courbe.' WHERE title = 'Sorting conveyor HBS-1 belt misaligned';
UPDATE tickets SET title = 'La climatisation de la salle d''embarquement ne refroidit plus', description = 'Température supérieure à 30 °C pendant les vols de l''après-midi.' WHERE title = 'Departure lounge HVAC not cooling';
UPDATE tickets SET title = 'Barrière du parking bloquée ouverte', description = 'Le bras ne redescend pas après la prise du ticket.' WHERE title = 'Car park barrier stuck open';
UPDATE tickets SET title = 'Trois feux de bord de piste 15/33 éteints', description = 'Feux 14, 15 et 22 signalés éteints par la tour pendant la ronde de nuit.' WHERE title = 'Three runway 15/33 edge lights out';
UPDATE tickets SET title = 'Écran des départs figé', description = 'L''écran de la porte 2 affiche les vols de la veille.' WHERE title = 'Departures FIDS screen frozen';
UPDATE tickets SET title = 'Arrêt d''urgence du convoyeur HBS-1', description = 'Le bouton d''arrêt d''urgence ne se réarme pas.' WHERE title = 'Sorting conveyor HBS-1 emergency stop';

-- Comments
UPDATE ticket_comments SET content = 'Pression hydraulique faible. Joint probablement défectueux, pièce en commande.' WHERE content = 'Hydraulic pressure low. Suspect seal failure, ordering spare part.';
UPDATE ticket_comments SET content = 'Merci d''informer le centre des opérations toutes les 4 heures.' WHERE content = 'Please keep the operations centre updated every 4 hours.';
UPDATE ticket_comments SET content = 'Je contrôle la tension de la bande après le dernier départ.' WHERE content = 'Will inspect the belt tension after the last departure.';
UPDATE ticket_comments SET content = 'Ventilateur remplacé et aérations du moteur nettoyées.' WHERE content = 'Replaced the cooling fan and cleaned the motor vents.';
UPDATE ticket_comments SET content = 'Bande réalignée et rouleaux de guidage réglés.' WHERE content = 'Belt realigned and tracking rollers adjusted.';
UPDATE ticket_comments SET content = 'Fluide frigorigène complété, relais du compresseur remplacé.' WHERE content = 'Refrigerant topped up, compressor relay replaced.';

-- Maintenance plans, and the tickets the scheduler already created from them (reporter_id IS NULL)
UPDATE maintenance_plans SET description = 'Contrôle mensuel du tapis : chaîne, plaques, sécurités' WHERE description = 'Monthly carousel inspection: drive chain, plates, safety switches';
UPDATE tickets SET description = REPLACE(description, 'Monthly carousel inspection: drive chain, plates, safety switches', 'Contrôle mensuel du tapis : chaîne, plaques, sécurités') WHERE reporter_id IS NULL;
UPDATE maintenance_plans SET description = 'Contrôle trimestriel : hydraulique et freins' WHERE description = 'Quarterly boarding stairs hydraulic and brake check';
UPDATE tickets SET description = REPLACE(description, 'Quarterly boarding stairs hydraulic and brake check', 'Contrôle trimestriel : hydraulique et freins') WHERE reporter_id IS NULL;
UPDATE maintenance_plans SET description = 'Tension de la bande et graissage des rouleaux' WHERE description = 'Bi-weekly conveyor belt tension and roller lubrication';
UPDATE tickets SET description = REPLACE(description, 'Bi-weekly conveyor belt tension and roller lubrication', 'Tension de la bande et graissage des rouleaux') WHERE reporter_id IS NULL;
UPDATE maintenance_plans SET description = 'Étalonnage semestriel et contrôle de radioprotection' WHERE description = 'Semi-annual X-ray radiation safety calibration';
UPDATE tickets SET description = REPLACE(description, 'Semi-annual X-ray radiation safety calibration', 'Étalonnage semestriel et contrôle de radioprotection') WHERE reporter_id IS NULL;
UPDATE maintenance_plans SET description = 'Essai en charge mensuel' WHERE description = 'Monthly standby generator load test';
UPDATE tickets SET description = REPLACE(description, 'Monthly standby generator load test', 'Essai en charge mensuel') WHERE reporter_id IS NULL;
UPDATE maintenance_plans SET description = 'Contrôle visuel hebdomadaire du balisage' WHERE description = 'Weekly runway 15/33 lighting visual inspection';
UPDATE tickets SET description = REPLACE(description, 'Weekly runway 15/33 lighting visual inspection', 'Contrôle visuel hebdomadaire du balisage') WHERE reporter_id IS NULL;
UPDATE tickets SET description = REPLACE(description, ' (due ', ' (prévue le ') WHERE reporter_id IS NULL;
UPDATE tickets t JOIN equipment e ON e.id = t.equipment_id
SET t.title = CONCAT('Maintenance préventive : ', e.name)
WHERE t.reporter_id IS NULL AND t.title LIKE 'Preventive maintenance: %';
