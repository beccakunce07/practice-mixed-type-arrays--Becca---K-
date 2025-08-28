/*Create a program to store and display user profiles for a basic application. Your
program should store and display one profile that contains the following:
● User name
● Age
● Subscription status
● User’s location
● User’s hobbies (at least two)
Complete the following tasks in order to create the program:
Tasks
Task 1: Create the Profile. Write code to create a profile array containing the
required elements. Fill the array with data for one fictional user profile. Remember
to include all the elements (user name, age, subscription status, user’s location,
user’s hobbies).
Task 2: Access and Log Profile Details. Use console.log() to access and display
the following:
● The user’s name.
● The second hobby from the hobbies array.
Task 3: Modify the Profile. Make the following updates:
● Update the user’s age to a new value.
● Add a new hobby to the hobbies array.
Task 4: Display the Updated Profile. Log the entire updated profile to verify the
changes.
*/


let userProfileArr = ["Abby", 12, false, {city: "Saint Louis"}, ["crocheting", "taking care of animals", "cooking", "drawing"]];
console.log(userProfileArr[0]);
console.log(userProfileArr[4][1]);

userProfileArr[0] = "Olivia";
userProfileArr[4] = ["crocheting", "taking care of animals", "cooking", "drawing", "reading"];
console.log(userProfileArr);

//I feel like there is a more concise way to edit and display the array.
