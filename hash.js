const showHashBtn = document.getElementById("showHashBtn");
const verifyPassword = document.getElementById("verifyPassword");
const result = document.getElementById("result");
const backBtn = document.getElementById("backBtn");
const copyHashBtn = document.getElementById("copyHashBtn");

let currentHash = "";

showHashBtn.addEventListener("click", async () => {

    const password = verifyPassword.value;

    if (password.trim() === "") {
        alert("Please enter your password.");
        return;
    }

    const response = await fetch("/show-hash", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            password: password
        })
    });

    const data = await response.json();
    currentHash = data.hash;

result.innerHTML = `
<h3>Your Password</h3>
<p><b>${password}</b></p>

<h2 style="text-align:center;">⬇</h2>

<h3>bcrypt Hashing</h3>

<h2 style="text-align:center;">⬇</h2>

<h3>Stored Hash</h3>

<textarea rows="4" style="width:100%;" readonly>${data.hash}</textarea>

<h2 style="text-align:center;">⬇</h2>

<h3>MySQL Database</h3>

<p>
Table: <b>users</b><br>
Column: <b>password_hash</b>
</p>

<p style="color:lime;font-weight:bold;">
✔ Password Stored Successfully
</p>

<hr>

<p>
Your original password is <b>never stored</b> in the database.
Only the bcrypt hash is stored.

This is the same security technique used by
Facebook, Instagram, Google, GitHub and many modern websites.
</p>
`;

});

backBtn.addEventListener("click", () => {
    window.location.href = "index.html";
});

copyHashBtn.addEventListener("click", async () => {

    if (currentHash === "") {
        alert("Please click 'Show Stored Hash' first.");
        return;
    }

    try {
        await navigator.clipboard.writeText(currentHash);
        alert("Hash copied successfully!");
    } catch (error) {
        console.error(error);
        alert("Failed to copy hash.");
    }

});