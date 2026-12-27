
# Experiment 03: Creating a Basic HTTP Server Using Node.js

## Aim
To create a basic HTTP server using Node.js and handle HTTP requests and responses.

## Objectives
1. Understand client-server communication.
2. Create a server using the HTTP module.
3. Send HTTP status codes and response headers.
4. Display Hello World in the browser.

## Requirements
- Node.js
- Visual Studio Code
- Google Chrome

## Procedure
1. Initialize the project using npm init -y.
2. Import the built-in HTTP module.
3. Create a server using http.createServer().
4. Set the response status code to 200.
5. Set Content-Type and X-Workshop headers.
6. Send Hello World using res.end().
7. Start the server on port 3000.
8. Open http://localhost:3000 in a browser.
9. Verify the response status and headers.

## How to Run
```bash
node server.js
```

Open http://localhost:3000 in your browser.

## Result
The HTTP server was successfully created and executed. It returned Hello World with HTTP status code 200 and the required response headers.

## Conclusion
Node.js HTTP module allows us to create web servers and handle client requests and responses.
