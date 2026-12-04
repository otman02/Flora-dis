# FloraDisk

La pépinière FloraDesk, spécialisée dans la culture de plantes ornementales, aromatiques et fruitières, souhaite digitaliser la gestion de son inventaire quotidien. Aujourd'hui, le suivi des stocks se fait encore sur papier, entraînant des erreurs de comptage, des ruptures de stock imprévues et une difficulté à anticiper l'arrosage selon les conditions climatiques locales.

## Ce que l'application permet de faire

Voir l'état du stock :

 En haut de la page, trois cartes se mettent à jour toutes seules : le nombre de références, la quantité totale de plantes en stock et la valeur totale du finoncier en DH.

Parcourir les plantes:
 Chaque plante est affichée sur une carte avec sa photo, son nom, sa catégorie, son nom scientifique, sa quantité et son prix. Quand il reste 5 plantes ou moins, un point rouge apparaît pour prévenir que le stock est bas.

Retrouver une plante rapidement:
 On peut chercher par nom, filtrer par catégorie (plante d'intérieur, aromatique, arbre fruitier, succulente) et trier par nom, par prix ou par quantité. Si rien ne correspond, un message « nothing found » s'affiche.

Gérer les plantes:
 Un formulaire permet d'ajouter une plante, avec une vérification des champs avant l'enregistrement. On peut aussi modifier ou supprimer une plante existante, et une confirmation SweetAlert2 s'affiche avant toute suppression pour éviter les erreurs.

Consulter la météo:
 On tape le nom d'une ville et l'application affiche la température, le vent et la pluie, avec un petit conseil du genre « Il fait chaud ; buvez de l'eau ».

Tout est sauvegardé dans le `localStorage` du navigateur, donc les modifications supressin et l'ajoute  restent même après avoir fermé la page. Le site s'adapte aussi aux écrans de téléphone et de tablette.

## Technologies utilisées

- HTML et JavaScript
- Tailwind CSS  
- SweetAlert2 
- Font Awesome 
- L'API Open-Meteo
- `localStorage` 



## Lancer le projet

1. Récupérer le projet :
   
   git clone https://github.com/otman02/nom-du-depot.git
   
2. L'ouvrir avec un serveur local; live server de vs code 
3. Ouvrir la page dans le navigateur 

pour le travail de tailwind ,sweet alert et api ;il faut de conexssion de internet 



## Le projet a été développé par

Otman Hannoun, apprenant à youcode youssofia .
https://github.com/otman02