let databaseEvents = [
    { id: "e1", title: "Guitar Lessons", category: "Music", isPast: false, capacity: 5 }, [cite: 11, 15, 23, 26, 32]
    { id: "e2", title: "Rock Festival", category: "Music", isPast: false, capacity: 0 }, [cite: 11, 15, 23, 26, 32]
    { id: "e3", title: "Planting Trees", category: "Environment", isPast: false, capacity: 15 }, [cite: 11, 15, 23, 26, 32]
    { id: "e4", title: "Past Charity Run", category: "Sports", isPast: true, capacity: 20 } [cite: 11, 15, 23, 26, 32]
];

console.log("Welcome to the Community Portal"); [cite: 8]

window.onload = function() {
    alert("Hey there! The community portal has fully loaded."); [cite: 9]
    renderPortalUI(databaseEvents);
};

function LocalEvent(id, title, category, isPast, capacity) { [cite: 28]
    this.id = id;
    this.title = title;
    this.category = category;
    this.isPast = isPast;
    this.capacity = capacity; [cite: 11, 26]
}

LocalEvent.prototype.checkAvailability = function() { [cite: 29]
    return this.capacity > 0;
};

function addEvent(title, category, capacity) { [cite: 23]
    let uniqueId = "e" + (databaseEvents.length + 1);
    let newEvent = new LocalEvent(uniqueId, title, category, false, capacity); [cite: 28]
    databaseEvents.push(newEvent); [cite: 35]
    renderPortalUI(databaseEvents);
}

function makeCategoryTracker() { [cite: 24]
    let count = 0;
    return function() {
        count++;
        return "Total registrations tracked: " + count;
    };
}
const trackGlobalRegistrations = makeCategoryTracker(); [cite: 24]

function filterEvents(callback) { [cite: 24]
    let matches = [];
    for (let i = 0; i < databaseEvents.length; i++) {
        if (callback(databaseEvents[i])) {
            matches.push(databaseEvents[i]);
        }
    }
    return matches;
}

function renderPortalUI(eventsToDisplay) { [cite: 39]
    const container = document.querySelector("#event-list-container"); [cite: 41]
    if (!container) return;
    
    container.innerHTML = "";

    eventsToDisplay.forEach(function(event) { [cite: 19]
        if (event.isPast === true || event.capacity <= 0) { [cite: 18]
            return; 
        }

        let cardDiv = document.createElement("div"); [cite: 42]
        cardDiv.className = "event-card";

        let heading = document.createElement("h3");
        heading.textContent = `Workshop: ${event.title}`; [cite: 13, 37]

        let details = document.createElement("p");
        details.textContent = `Category: ${event.category} | Slots left: ${event.capacity}`; [cite: 13]

        let regButton = document.createElement("button");
        regButton.textContent = "Register";
        regButton.onclick = function() { [cite: 47]
            handleDirectRegistration(event.id);
        };

        cardDiv.appendChild(heading);
        cardDiv.appendChild(details);
        cardDiv.appendChild(regButton);
        container.appendChild(cardDiv); [cite: 42]
    });
}

const categoryDropdown = document.querySelector("#category-filter"); [cite: 41]
if (categoryDropdown) {
    categoryDropdown.onchange = function(event) { [cite: 48]
        let selected = event.target.value;
        if (selected === "all") {
            renderPortalUI(databaseEvents);
        } else {
            let filtered = databaseEvents.filter(function(item) { [cite: 36]
                return item.category === selected;
            });
            renderPortalUI(filtered);
        }
    };
}

const searchInput = document.querySelector("#search-box"); [cite: 41]
if (searchInput) {
    searchInput.onkeydown = function(event) { [cite: 49]
        console.log("User typing search criteria... Key: " + event.key); [cite: 49, 73]
        let value = searchInput.value.toLowerCase();
        let matched = databaseEvents.filter(function(item) {
            return item.title.toLowerCase().includes(value);
        });
        renderPortalUI(matched);
    };
}

function handleDirectRegistration(eventId) {
    console.log("DEBUG: Initializing registration workflow for target ID: " + eventId); [cite: 73]
    
    try {
        let event = databaseEvents.find(function(e) { return e.id === eventId; });
        
        if (!event) {
            throw new Error("Target event identifier could not be resolved."); [cite: 20]
        }
        if (event.capacity <= 0) {
            throw new Error("Action denied. This registration slot is completely full."); [cite: 20]
        }

        event.capacity--; [cite: 13]
        
        const statusBox = document.querySelector("#status-box"); [cite: 41]
        if (statusBox) {
            statusBox.textContent = "Successfully reserved your seat for " + event.title; [cite: 42]
            statusBox.style.color = "green";
        }

        console.log(trackGlobalRegistrations()); [cite: 24]
        renderPortalUI(databaseEvents); [cite: 42]

    } catch (error) {
        console.error("DEBUG CRITICAL ERROR: Registration workflow terminated. Reason: " + error.message); [cite: 20, 70]
    }
}

const myForm = document.querySelector("#registration-form"); [cite: 41, 62]
if (myForm) {
    myForm.onsubmit = function(event) {
        event.preventDefault(); [cite: 64]

        let userName = myForm.elements["fullName"].value; [cite: 64]
        let userEmail = myForm.elements["emailAddress"].value; [cite: 64]
        let inlineErrorBox = document.querySelector("#form-errors"); [cite: 41, 65]

        if (userName.trim() === "") {
            inlineErrorBox.textContent = "Submission rejected. Name field is mandatory."; [cite: 65]
            return;
        }
        if (userEmail.includes("@") === false) {
            inlineErrorBox.textContent = "Submission rejected. Email formatting is incorrect."; [cite: 65]
            return;
        }

        inlineErrorBox.textContent = "";
        
        let formData = { name: userName, email: userEmail }; [cite: 64]
        submitUserRegistrationToServer(formData);
    };
}

const spinner = document.querySelector("#loading-spinner"); [cite: 41, 55]

async function fetchRemoteMockEvents() { [cite: 50, 55]
    try {
        if (spinner) spinner.style.display = "block"; [cite: 55]

        let response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=3"); [cite: 54, 55]
        let remoteData = await response.json();
        
        console.log("Asynchronous resource load verified:", remoteData); [cite: 54, 55]
    } catch (error) {
        console.log("Asynchronous operations pipeline failure:", error); [cite: 54]
    } finally {
        if (spinner) spinner.style.display = "none"; [cite: 55]
    }
}

function submitUserRegistrationToServer(userData) { [cite: 67]
    console.log("DEBUG: Packaging data payload destination network endpoint...", JSON.stringify(userData)); [cite: 73]

    fetch("https://jsonplaceholder.typicode.com/posts", { [cite: 68]
        method: "POST",
        body: JSON.stringify(userData),
        headers: { "Content-type": "application/json; charset=UTF-8" }
    })
    .then(function(response) {
        if (response.ok) {
            setTimeout(function() { [cite: 68]
                alert("Success! Your remote server transaction has completed."); [cite: 68]
            }, 1500);
        } else {
            alert("The destination network endpoint rejected your packet structure."); [cite: 68]
        }
    })
    .catch(function(err) {
        console.log("Hardware network layer abstraction fault:", err);
    });
}

function displaySystemLogs(message, limit = 5) { [cite: 58]
    console.log(`System Diagnostic Output [Constraint ${limit}]: ${message}`); [cite: 13]
}

function processDestructuredMember(communityMember) {
    const { firstName, role } = communityMember; [cite: 59]
    console.log(`Identity verified: ${firstName} operates with clearance: ${role}`); [cite: 13]
}

function duplicateAndPruneCatalog() {
    let freshClonedManifest = [...databaseEvents]; [cite: 60]
    freshClonedManifest.pop();
    displaySystemLogs("Sandbox clone array safely isolated.", 1); [cite: 58]
}

$(document).ready(function() { [cite: 74]
    $('#registerBtn').click(function() { [cite: 78]
        $('.event-card').fadeOut(250).fadeIn(250); [cite: 78]
    });
});