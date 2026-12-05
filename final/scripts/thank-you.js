const info = new URLSearchParams(window.location.search);

document.querySelector("#results").innerHTML = `
<h2>Submitted Details</h2>
<p><strong>Name:</strong> ${info.get("lname")}, ${info.get("fname")}</p>
<p><strong>Email:</strong> ${info.get("email")}</p>
<p><strong>Phone Number:</strong> ${info.get("phone")}</p>
<p><strong>Address:</strong> ${info.get("address")}, Frog Creek, Pennsylvania</p>`