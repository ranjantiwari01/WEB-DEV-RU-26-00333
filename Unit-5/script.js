document.querySelectorAll(".notes-button").forEach(function(button) {
  button.addEventListener("click", function() {
    const note = document.getElementById(button.getAttribute("aria-controls"));
    const isOpen = button.getAttribute("aria-expanded") === "true";

    note.hidden = isOpen;
    button.setAttribute("aria-expanded", isOpen ? "false" : "true");
    button.textContent = isOpen ? "Show notes" : "Hide notes";
  });
});

// The HTML contains the same profile for opening the page directly.
if (location.protocol !== "file:") {
  fetch("student.json")
    .then(function(response) {
      if (!response.ok) throw new Error("Profile unavailable");
      return response.json();
    })
    .then(function(student) {
      document.getElementById("student-name").textContent = student.name;
      document.getElementById("student-intro").textContent = student.introduction;
      const list = document.getElementById("skill-list");
      list.innerHTML = "";
      student.skills.forEach(function(skill) {
        const item = document.createElement("li");
        item.textContent = skill;
        list.appendChild(item);
      });
    })
    .catch(function() {
      // Keep the profile already written in the HTML.
    });
}
