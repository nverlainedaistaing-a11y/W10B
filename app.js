
/* PART 1: querySelector()
 Change the style of an element*/

// Select the first h1 element
let heading = document.querySelector("h1");

// Modify three CSS properties
heading.style.color = "white";
heading.style.backgroundColor = "navy";
heading.style.textAlign = "center";


// PART 2: querySelectorAll()
// Modify content using innerText

// Select all elements with the description class
let descriptions = document.querySelectorAll(".description");

// Loop through all selected elements
for (let i = 0; i < descriptions.length; i++) {

    descriptions[i].innerText =
        "Updated description number " + (i + 1);

}


// PART 3: getElementById()
// Insert a new nested HTML tag


// Select the content box by its ID
let contentBox = document.getElementById("content-box");

// Insert a new paragraph as the last child
contentBox.insertAdjacentHTML(
    "beforeend",
    "<p>This is a new nested paragraph.</p>"
);



// PART 4: getElementsByClassName()
// Insert a new tag before existing elements

// Select all elements with the comment class
let comments = document.getElementsByClassName("comment");

// Loop through all selected comments
for (let i = 0; i < comments.length; i++) {

    comments[i].insertAdjacentHTML(
        "beforebegin",
        "<h3>New heading before comment</h3>"
    );

}



// BONUS 1: Check the length of HTML content - Bonus given 


// Function accepting a CSS selector
function check_content_length(selector) {

    // Select all matching elements
    let elements = document.querySelectorAll(selector);

    // Loop through the selected elements
    for (let i = 0; i < elements.length; i++) {

        // Check if the HTML content is shorter than 30
        if (elements[i].innerHTML.length < 30) {

            elements[i].innerHTML = "NOT ENOUGH";

        }
    }
}

// Execute the function
check_content_length(".check-length");


/* ================================================
 BONUS 2: Find elements containing "happy"
================================================  */

// Function accepting an array of CSS selectors
function find_happy_elements(selectors) {

    // Loop through every CSS selector
    for (let i = 0; i < selectors.length; i++) {

        // Select all elements matching the current selector
        let elements = document.querySelectorAll(selectors[i]);

        let happyFound = false;

        // Search for the word "happy"
        for (let j = 0; j < elements.length; j++) {

            if (elements[j].innerHTML.includes("happy")) {

                happyFound = true;
                break;

            }
        }

        // Insert a paragraph after every matching element
        // if at least one contains the word "happy"
        if (happyFound === true) {

            for (let j = 0; j < elements.length; j++) {

                elements[j].insertAdjacentHTML(
                    "afterend",
                    "<p>happy tag above</p>"
                );

            }
        }
    }
}

// Execute the function with multiple CSS selectors
find_happy_elements([
    ".emotion",
    ".status",
    ".activity"
]);


/* *****************================================
// BONUS 3: Dynamic user profiles
 ================================================ */

// Create an array of user objects
let users = [
    {
        username: "VerlaineDN",
        bio: "I love JavaScript. Golly, coding is fun!",
        profile_image_url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },
    {
        username: "CodeMaster",
        bio: "This darn project is frick difficult.",
        profile_image_url: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },
    {
        username: "TechExplorer",
        bio: "Golly! I fixed that darn bug. Frick!",
        profile_image_url: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    }
];

// Select the empty profile container
let profileContainer = document.getElementById("user-profiles");

// Loop through every user
for (let i = 0; i < users.length; i++) {

    // Replace all unwanted words with four asterisks
    let cleanBio = users[i].bio.replace(
        /frick|darn|golly/gi,
        "****"
    );

    // Insert the username, cleaned bio and profile image
    profileContainer.insertAdjacentHTML(
        "beforeend",
        `
        <article class="profile-card">

            <img src="${users[i].profile_image_url}"
                 alt="${users[i].username}">

            <h3>${users[i].username}</h3>

            <p>${cleanBio}</p>

        </article>
        `
    );

}


/* *****************************===============================
// Confirm that the script has completed
 ================================================*/

console.log("W10B DOM manipulation completed successfully.");
