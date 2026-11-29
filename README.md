# TaskFlow

Petite application de suivi de tâches pour étudiants, développée avec Angular 22 dans le cadre du cours.

## Fonctionnalités

- Ajouter, terminer et supprimer une tâche
- Compteur de tâches restantes
- Priorité (basse, moyenne, haute) et date d'échéance

## Lancer le projet

```bash
cd front-end
npm install
ng serve
```

Puis ouvrir http://localhost:4200.

## Structure

- `models/` : interface `Task`
- `pipes/` : pipe `priorityClass`
- `task-list/` : composant parent, avec l'état des tâches dans un `signal`
- `task-card/` : composant enfant, avec `input()` et `output()`
- `home/` et `about/` : sections d'information

## Tests

```bash
ng test
```