
# Experiment 02: File Handling Using Node.js fs Module

## Aim
To perform Create, Read, Update and Delete (CRUD) operations on files using the Node.js file system (fs) module.

## Objectives
1. Understand the Node.js fs module.
2. Create and read text files.
3. Append data to existing files.
4. Delete files using Node.js.
5. Handle file system errors using try/catch.

## Requirements
- Node.js
- Visual Studio Code
- JavaScript

## Procedure
1. Create a project folder named Experiment-02-File-Handling.
2. Initialize the project using npm init -y.
3. Import the promise-based fs module.
4. Create a file named file-crud.js.
5. Use writeFile() to create a text file.
6. Use readFile() to display its content.
7. Use appendFile() to update the content.
8. Use unlink() to delete the file.
9. Verify that the file has been deleted.
10. Execute the program using Node.js.

## How to Run

```bash
node file-crud.js
```

## Result
The program was executed successfully. File creation, reading, appending and deletion operations were performed using the Node.js fs module.

## Conclusion
The Node.js fs module provides methods to perform file operations. Asynchronous methods with promises and try/catch help handle file operations efficiently.
