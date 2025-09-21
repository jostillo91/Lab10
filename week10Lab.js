/* 
   Copyright (c) 2023 Promineo Tech
   Author:  Promineo Tech Academic Team
   Subject:  JavaScript and DOM Manipulation 
   FE Lab Week 10
*/

/* ----------------------------------------------------- */
// Key Term List:
// DOM (Document Object Model)
// Element/node
// CSS Selector (class/id/node)
// Event Listener
//.createElement
//.getElementBy___
//.querySelector
//.append
//.prepend
// element.style.____ = ''
// .innerHTML = 'Hello World'
//

/* ----------------------------------------------------- */
// Please do not alter the existing code unless instructed to do so.
// Read the comments and add your code where it is specified for each question.
/* ----------------------------------------------------- */

/*------------------------ Creating a website with only JS ------------------------*/
console.log(`-------------------------- 
Part 1: Create a form with only JavaScript`)

/** 
 *
 * Step 1: Uncomment out the 'console.log(myForm)' at the bottom of the section.
 * Step 2: Using let, make a new variable called 'myForm'.
 * Step 3: Set it to be equal to document.createElement('form') // check the result in the console.
 * Step 4: Repeat steps 2 and 3, but with: myLabel, myInput . This input will be used to enter a name.
 * Step 5: Set the .innerHTML of myLabel to be equal to 'Name'
 * Step 6: Append myLabel to myForm, then append myInput to myForm
 * Step 7: Append myForm to document.body
           You should now have a label and a input on your website.
           Do the same steps, appending a label/input for Email, and a submit button to your form.
 * ↓ YOUR CODE HERE ↓ */

// Step 2-3: Create form, label, and input elements
let myForm = document.createElement('form');
let myLabel = document.createElement('label');
let myInput = document.createElement('input');

// Step 5: Set label innerHTML
myLabel.innerHTML = 'Name';

// Step 6: Append elements to form
myForm.append(myLabel);
myForm.append(myInput);

// Create email label and input
let emailLabel = document.createElement('label');
let emailInput = document.createElement('input');
emailLabel.innerHTML = 'Email';
myForm.append(emailLabel);
myForm.append(emailInput);

// Create submit button
let submitButton = document.createElement('button');
submitButton.innerHTML = 'Submit';
submitButton.type = 'submit';
myForm.append(submitButton);

// Step 7: Append form to body
document.body.append(myForm);

console.log(myForm)
//Question: Besides changing the innerHTML, what other HTML things can we change using JavaScript?
//Answer: We can change attributes (id, class, src, href, etc.), styles (backgroundColor, color, display, etc.), 
//        add/remove classes, set text content, and modify element properties like type, value, etc.

/*------------------------ Styling a form with only JavaScript------------------------*/
console.log(`-------------------------- 
Part 2: Styling our form with only JavaScript`)

/**
 *  Hint: element.style.cssProperty = ''
 *
 *  Step 1: Change the background color of your form to your favorite color.
 *         (you can use an accepted string, hex (ex: #DBF9FC) or rgb, (ex: rgb(255,122,89)))
 *  Step 2: Change the font color so it's readable over your background color
 *  Step 3: Give your form a display of flex, a flex-direction of column, and a max-width of 250px
 *
 * ↓ YOUR CODE HERE ↓ */

// Step 1: Change background color
myForm.style.backgroundColor = '#DBF9FC';

// Step 2: Change font color for readability
myForm.style.color = '#333333';

// Step 3: Set flex properties and max-width
myForm.style.display = 'flex';
myForm.style.flexDirection = 'column';
myForm.style.maxWidth = '250px';

// Add some padding and border for better appearance
myForm.style.padding = '20px';
myForm.style.border = '2px solid #4A90E2';
myForm.style.borderRadius = '8px';
myForm.style.margin = '20px';

//Question: Do you prefer styling with JavaScript or CSS?
//Answer: CSS is generally preferred for styling as it's more maintainable, performant, and follows separation of concerns.
//        JavaScript styling is useful for dynamic styling based on user interactions or data.

/*------------------------ Creating a table with only JavaScript ------------------------*/
console.log(`-------------------------- 
Part 3: Creating a table with only JavaScript`)

/*
 * Note: Most of these steps are similar to Part 1.

 * Step 1: Uncomment out the console.log(myTable) below.       
 * Step 2: Create 4 new table elements: <table>, <tr>, <td>, <td>. Store them in variables using let
 * Step 3: One of your TD elements innerHTML should be 'Name', the other should be 'Email'.
 * Step 4: Append them in the same way that we create a table with HTML.
 * Step 5: Append the finished <table> to your <body>. It should now be on your website. 
          As an added challenge, try to create a complete table with 2 rows, name/email and append it to the body.

 * Final Step: Style your table using JavaScript starting with a border. You may need to target more element/nodes than we did with myTable.
 * ↓ YOUR CODE HERE ↓ */

// Step 2: Create table elements
let myTable = document.createElement('table');
let headerRow = document.createElement('tr');
let nameHeader = document.createElement('td');
let emailHeader = document.createElement('td');

// Step 3: Set innerHTML for headers
nameHeader.innerHTML = 'Name';
emailHeader.innerHTML = 'Email';

// Step 4: Append elements to create table structure
headerRow.append(nameHeader);
headerRow.append(emailHeader);
myTable.append(headerRow);

// Create a second row with sample data
let dataRow = document.createElement('tr');
let nameData = document.createElement('td');
let emailData = document.createElement('td');
nameData.innerHTML = 'John Doe';
emailData.innerHTML = 'john@example.com';
dataRow.append(nameData);
dataRow.append(emailData);
myTable.append(dataRow);

// Step 5: Append table to body
document.body.append(myTable);

// Final Step: Style the table
myTable.style.border = '2px solid #333';
myTable.style.borderCollapse = 'collapse';
myTable.style.margin = '20px';
myTable.style.width = '300px';

// Style table cells
let allCells = myTable.querySelectorAll('td');
allCells.forEach(cell => {
    cell.style.border = '1px solid #333';
    cell.style.padding = '10px';
    cell.style.textAlign = 'center';
});

// Style header row
let headerCells = headerRow.querySelectorAll('td');
headerCells.forEach(cell => {
    cell.style.backgroundColor = '#4A90E2';
    cell.style.color = 'white';
    cell.style.fontWeight = 'bold';
});

console.log(myTable)
//Question: While this is clearly a more round-about way of making a table, how can using JavaScript in this way
//          more beneficial than HTML?
//Answer: JavaScript-generated tables are beneficial for dynamic content, data from APIs, user-generated content,
//        conditional rendering, and when you need to manipulate table structure based on user interactions or data changes.

/*------------------------ Changing our body background on click ------------------------*/
console.log(`-------------------------- 
Part 4: Changing our background on click`)
/**
 * Documentation: https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events
 *
 * Step 1: In our HTML, uncomment out the <button> element.
 * Step 2: Read through the documentation up through the first block of code.
 *         We're going to use rgb (ex: rgb(0,125,255) ) to change the color of our body's background when we click the button
 * Step 3: Create a variable called myButton that uses getElementById() to target the button in step 1.
 * Step 4: Use the 'addEventListener' method on myButton.
 *         addEventListener is a method takes in two arguments: an event listener type, and a function.
 * Step 5: For the first argument, add 'click'. For the second argument, add a function body... (ex: function (){})
 * Step 6: Inside of the function body, change the backgroundColor of our body element.
 *         Let's use rgb(0,125,255) to change the color, and Math.random() to change the values inside rgb().
 * Step 7: Click the button in your index.html and see the background change!
 *
 * ↓ YOUR CODE HERE ↓ */

// Step 3: Get the button element
let myButton = document.getElementById('myButton');

// Step 4-6: Add event listener with click event and function
myButton.addEventListener('click', function() {
    // Generate random RGB values
    let red = Math.floor(Math.random() * 256);
    let green = Math.floor(Math.random() * 256);
    let blue = Math.floor(Math.random() * 256);
    
    // Change body background color with random RGB
    document.body.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
});

//Question: What other event listeners are there?
//             Try them out by replacing 'click' in your function above!
//Answer: Other event listeners include: 'mouseover', 'mouseout', 'keydown', 'keyup', 'focus', 'blur', 
//        'submit', 'load', 'resize', 'scroll', 'dblclick', 'mousedown', 'mouseup', 'change', 'input', etc.

console.log(`-----------Finished------------`)

/**
 * Extra Project Ideas:
 *
 * 1: Create a button that changes the innerHTML of a div back and forth from 'Hello' to 'World'
 * 2: Create an image that disappears when you hover over it, and reappears when you hover off.
 * 3: When you click your form button, get the input values of your name/email input,
 *    and append a new <tr> containing those values to your tBody element.
 *    Look into event.preventDefault(). Buttons inside of forms have a default setting to refresh the page.
 */
