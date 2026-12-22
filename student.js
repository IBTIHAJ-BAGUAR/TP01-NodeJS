const http = require('http');

const students = [
    { id: 1, nom: 'Alami', prenom: 'Sara', filiere: 'DEV' },
    { id: 2, nom: 'Bennani', prenom: 'Yassine', filiere: 'DEV' },
    { id: 3, nom: 'Amrani', prenom: 'Salma', filiere: 'ID' },
    { id: 4, nom: 'Alaoui', prenom: 'Omar', filiere: 'DEV' },
    { id: 5, nom: 'Mansouri', prenom: 'Imane', filiere: 'GI' }
];

const server = http.createServer((req, res) => {

    if (req.method === 'GET' && req.url === '/') {
        res.end('Bienvenue dans Student API');

    } else if (req.method === 'GET' && req.url === '/students') {
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(students));

    } else if (req.method === 'GET' && req.url === '/about') {
        res.end('Application de gestion des etudiants');

    } else if (req.method === 'GET' && req.url === '/health') {
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ status: 'OK' }));

    } else {
        res.statusCode = 404;
        res.end('Page introuvable');
    }

});

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Serveur : ${PORT}`);
});