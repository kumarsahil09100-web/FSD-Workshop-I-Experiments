
const fs = require("fs/promises");

async function fileCRUD() {
    const fileName = "notes.txt";

    try {
        // 1. Create a file and write initial content
        await fs.writeFile(fileName, "FSD Workshop-I\n");
        console.log("File created.");

        // 2. Read the original content
        const originalContent = await fs.readFile(fileName, "utf8");
        console.log("Original content:");
        console.log(originalContent);

        // 3. Append new content to the file
        await fs.appendFile(
            fileName,
            "Learning Node.js file system module.\n"
        );

        // 4. Read the updated content
        const updatedContent = await fs.readFile(fileName, "utf8");
        console.log("Updated content:");
        console.log(updatedContent);

        // 5. Delete the file
        await fs.unlink(fileName);
        console.log("File deleted.");

        // 6. Verify that the file no longer exists
        try {
            await fs.access(fileName);
            console.log("Verification: File still exists.");
        } catch {
            console.log(
                "Verification: notes.txt is no longer present after the program completes."
            );
        }

    } catch (error) {
        console.error("File operation error:", error.message);
    }
}

fileCRUD();
