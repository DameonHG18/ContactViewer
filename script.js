"use strict";

const button = document.getElementById("startBtn");

button.addEventListener("click", function () {
    let command = "";

    do {
        command = prompt(menuString + "\n\nEnter command:");

        if (command === null) break;

        command = command.toLowerCase();

        // LIST
        if (command === "list") {
            let result = "";

            for (let i = 0; i < contacts.length; i++) {
                let data = contacts[i].split("|");
                result += data[0] + " - " + data[1] + "\n";
            }

            alert(result);
        }

        // GET
        else if (command.startsWith("get")) {
            let parts = command.split(" ");
            let number = parseInt(parts[1]);
            let found = false;

            for (let i = 0; i < contacts.length; i++) {
                let data = contacts[i].split("|");

                if (parseInt(data[0]) === number) {
                    alert(
                        "Contact info for " + data[1] + "\n" +
                        "Email: " + data[2] + "\n" +
                        "Phone: " + data[3]
                    );

                    found = true;
                    break;
                }
            }

            if (!found) {
                alert("Contact not found.");
            }
        }

        // EXIT
        else if (command === "exit") {
            alert("Goodbye!");
        }

        // INVALID
        else {
            alert("Invalid command.");
        }

    } while (command !== "exit");
});