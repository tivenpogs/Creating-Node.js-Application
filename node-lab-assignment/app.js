const http = require('http');

const getRootContent = require('./modules/rootMessage');
const getAboutContent = require('./modules/aboutMessage');
const getContactContent = require('./modules/contactMessage');

const PORT = 5000;
const PARAM_NAME = "John Smith";

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/html');

    switch (req.url) {
        case '/':
            res.statusCode = 200;
            res.end(`
                <h1>Welcome to my Node.js Application</h1>
                <p>${getRootContent(PARAM_NAME)}</p>
            `);
            break;

        case '/about':
            res.statusCode = 200;
            res.end(`
                <h1>This is the About Page</h1>
                <p>${getAboutContent(PARAM_NAME)}</p>
            `);
            break;

        case '/contact':
            res.statusCode = 200;
            res.end(`
                <h1>This is the Contact Page</h1>
                <p>${getContactContent(PARAM_NAME)}</p>
            `);
            break;

        case '/gallery':
            res.statusCode = 200;
            res.end(`
                <h1>This is the Gallery Page</h1>
            `);
            break;

        default:
            res.statusCode = 404;
            res.end('Invalid Request');
            break;
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});

/* 
 * Name: Steven B. Timbol
 * Date: July 22, 2026
 * Section: [WD-302]
 */