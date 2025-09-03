const fs = require("fs");

// 1 list of 5 student names
fs.writeFileSync("students.txt", "Alice\nBob\nCharlie\nDavid\nEva");
console.log("students.txt created and written successfully!");


// 2 Append 2 more student names
fs.appendFileSync("students.txt", "\nPromise\nPeter")
console.log("added two student to students.txt")

// 3 read the content of the student
fs.readFile("./students.txt", "utf-8", (error, data) => {
    if (error) return "File not found"
    console.log(data)
})

console.log("READING CONTENT OF STUDENT")

// 4 rename student.txt to web2.txt
fs.renameSync("students.txt", "web2.txt")
console.log("Renamed file successfully")

// 5 Make a copy of web2.txt and name it web2-advance.txt
fs.copyFileSync("web2.txt", "web2-advance.txt")
console.log("Copied file successfully")    

// 6 Delete a File
fs.unlinkSync("classB.txt")
console.log("File deleted successfully")

// 7 Move a File
fs.renameSync("web2.txt", "backup/web2.txt");
console.log("web2.txt moved into backup folder!");

// 8 Create a users.json file that stores an array of user objects (id, name, email)
fs.writeFileSync("users.json", "[{\n\ \"id\", \n\ \"name\", \n\ \"email\" \n\}]")
console.log("user.json file created successfully")

//- Write a function to: -> Add a new user -> Update a user's email -> Delete a user by id -> Read all users


function adduser(id, name, email) {
    let users = [];
    const newUser = { id, name, email };
    users.push(newUser);
    fs.appendFile("users.json", JSON.stringify(users), (e, d) => {
        if (e) { 
            console.log("Error")
            return; 
        }
        console.log(d)
    })
}
adduser('2', "promotex", "pius20@gmail.com")


function updateemail(id, newEmail) {
    let users = [];
    const user = users.find(u => u.id === id);
    if (user) {
        user.email = newEmail;
        fs.writeFile("users.json", JSON.stringify(users), (e, d)=> {
            if (e) {
                console.log("Error")
                return;
            }
            console.log(`User with id=${id} updated!`)
        });
    }
}

updateemail("1", "promise@gmail.com")

function deleteuser(id) {
    let users = [];
    if (fs.existsSync("users.json")) {
        const data = fs.readFileSync("users.json", "utf-8");
        users = JSON.parse(data);
    }
    const newUsers = users.filter(u => u.id !== id);
    fs.writeFileSync("users.json", JSON.stringify(newUsers));

    console.log(`User with id=${id} deleted successfully`);
}

deleteuser("2");


function readFile() {
    const data = fs.readFileSync("users.json", "utf-8")
    console.log("Reading user")
    console.log(data)
}

readFile()


// // 9 Create a script that watches a folder for changes (add/edit/delete files)

fs.watch("./backup", (eventType, filename) => {
    if (filename) {
        console.log(`Type of change: ${eventType}`);
        console.log(`File: ${filename}`);
    }
    else {
    console.log("Filename not provided");
    }
})
