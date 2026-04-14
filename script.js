function toggleText() {
    let text = document.getElementById("hiddenText");

    if (text.style.display === "none") {
        text.style.display = "block";
    } else {
        text.style.display = "none";
    }
}

function downloadCV() {
    alert("Downloading CV...");
}

function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        document.getElementById("error").innerText = "Please fill all fields!";
        return false;
    }

    alert("Message sent!");
    return true;
}