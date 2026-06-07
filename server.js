const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// 1. Le Middleware de vérification du temps
const verifHeureEtJour = (req, res, next) => {
    const dateActuelle = new Date();
    
    const jourDeLaSemaine = dateActuelle.getDay(); // 0 = Dimanche, 1 = Lundi, ..., 6 = Samedi
    const heure = dateActuelle.getHours();        // Heure actuelle (0-23)

    // Vérification : du lundi (1) au vendredi (5) ET entre 9h et 17h
    if (jourDeLaSemaine >= 1 && jourDeLaSemaine <= 5 && heure >= 9 && heure < 17) {
        next(); // Tout est bon ! On passe à la suite (la page demandée)
    } else {
        // Si on est hors des horaires, on bloque et on affiche ce message
        res.send(`
            <style>
                body { font-family: Arial, sans-serif; text-align: center; padding-top: 50px; background-color: #f8d7da; color: #721c24; }
                h1 { font-size: 3rem; }
            </style>
            <h1>Application indisponible</h1>
            <p>Désolé, ce site est uniquement disponible pendant les heures de travail (du lundi au vendredi, de 9h00 à 17h00).</p>
        `);
    }
};

// 2. On applique le middleware à toutes nos routes
app.use(verifHeureEtJour);

// 3. Permettre à Express de servir le fichier CSS static
app.use(express.static(path.join(__dirname, 'public')));

// 4. Définition des routes pour nos pages HTML
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/services', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'services.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// 5. Démarrage du serveur
app.listen(PORT, () => {
    console.log(`Le serveur est lancé sur http://localhost:${PORT}`);
});