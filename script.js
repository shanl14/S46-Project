const userName = prompt("Register your name for the quiz");


if (userName) {
  const greeting = document.createElement("h2");
  greeting.textContent = `Hello, ${userName}, Welcome to Tech Learner. Your name is now registered.`;
  greeting.className = "greeting-text";


  document.getElementById("greeting-container").appendChild(greeting);
}
