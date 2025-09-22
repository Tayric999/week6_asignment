
// Event Handling
document.getElementById("btn").addEventListener("click", () => {
  document.getElementById("message").textContent = "Button was clicked!";
});


//Building interactive elements
let count = 0; // starting point

    const countDisplay = document.getElementById("count");
    const incBtn = document.getElementById("increase");
    const decBtn = document.getElementById("decrease");
    const resetBtn = document.getElementById("reset");

    function updateDisplay() {
      countDisplay.textContent = count;
    }

    incBtn.addEventListener("click", () => {
      count++;
      updateDisplay();
    });

    decBtn.addEventListener("click", () => {
      count--;
      updateDisplay();
    });

    resetBtn.addEventListener("click", () => {
      count = 0;
      updateDisplay();
    });


    //Form validation
    form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop form from sending
  if (nameInput.value.trim() === "") {
    alert("Name is required");
  }
});

