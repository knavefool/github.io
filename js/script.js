//CIS148 Capstone Project JavaScript File
//John Barrymore
//Shows a message when the contact form is submitted. The message includes the first name of the user. The form is reset after submission.

console.log("Script.js is working");

const contactForm = document.querySelector(".contact-form");
const formMessage = document.querySelector("#form-message");
const firstName = document.querySelector("#first-name");

function showMessage(event) {
  event.preventDefault();
  formMessage.textContent = `Thanks, ${firstName.value}! This site is under construction, so your message was not sent.`;
  contactForm.reset();
}
if (contactForm) {
  contactForm.addEventListener("submit", showMessage);
}



//CIS148 Capstone Project JavaScript File
//John Barrymore
//Reveals hidden content when the "Show Blog Link" button is clicked. The button text changes to "Hide Blog Link" when the content is revealed, and back to "Show Blog Link" when the content is hidden.

const blogButton = document.querySelector("#blog-button");
const blog = document.querySelector("#blog");
function toggleBlogLink() {
  if (blog.hidden) {
    blog.hidden = false;
    blogButton.textContent = "Hide Blog Link";
    blogButton.setAttribute("aria-expanded", "true");
  } else {
    blog.hidden = true;
    blogButton.textContent = "Show Blog Link";
    blogButton.setAttribute("aria-expanded", "false");
  }
}
if (blogButton) {
  blogButton.addEventListener("click", toggleBlogLink);
}