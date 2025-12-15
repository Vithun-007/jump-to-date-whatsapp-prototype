const chatBody = document.getElementById("chatBody");
const stickyDate = document.getElementById("stickyDate");
const separators = document.querySelectorAll(".date-separator");

/* Jump to selected date */
function jumpToDate() {
  const selectedDate = document.getElementById("datePicker").value;
  const messages = document.querySelectorAll(".message");

  for (let msg of messages) {
    if (msg.dataset.date === selectedDate) {
      msg.scrollIntoView({ behavior: "smooth", block: "center" });
      msg.classList.add("highlight");

      setTimeout(() => msg.classList.remove("highlight"), 2000);
      return;
    }
  }

  alert("No messages found for selected date");
}

/* Update sticky date on scroll */
chatBody.addEventListener("scroll", () => {
  let currentDate = "";

  separators.forEach(sep => {
    const rect = sep.getBoundingClientRect();
    const bodyRect = chatBody.getBoundingClientRect();

    if (rect.top <= bodyRect.top + 10) {
      currentDate = sep.innerText;
    }
  });

  if (currentDate) {
    stickyDate.innerText = currentDate;
  }
});
