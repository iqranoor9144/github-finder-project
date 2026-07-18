const searchBtn = document.getElementById("searchBtn");
const username = document.getElementById("username");

const result = document.getElementById("result");
const avatar = document.getElementById("avatar");
const nameEl = document.getElementById("name");
const login = document.getElementById("login");
const bio = document.getElementById("bio");
const repos = document.getElementById("repos");
const followers = document.getElementById("followers");
const following = document.getElementById("following");
const locationEl = document.getElementById("location");
const profileLink = document.getElementById("profileLink");

async function getUser() {

    const user = username.value.trim();

    if (user === "") {
        alert("Please enter a GitHub username!");
        return;
    }

    result.style.display = "none";

    try {

        const response = await fetch(`https://api.github.com/users/${user}`);

        if (!response.ok) {
            throw new Error("User not found");
        }

        const data = await response.json();

        avatar.src = data.avatar_url;
        nameEl.textContent = data.name || "No Name";
        login.textContent = "@" + data.login;
        bio.textContent = data.bio || "No bio available.";
        repos.textContent = data.public_repos;
        followers.textContent = data.followers;
        following.textContent = data.following;
        locationEl.textContent = data.location || "Not Available";
        profileLink.href = data.html_url;

        result.style.display = "block";

    } catch (error) {

        result.style.display = "block";

        avatar.src = "";
        nameEl.textContent = "❌ User Not Found";
        login.textContent = "";
        bio.textContent = "Please check the username and try again.";
        repos.textContent = "0";
        followers.textContent = "0";
        following.textContent = "0";
        locationEl.textContent = "-";
        profileLink.removeAttribute("href");
    }
}

searchBtn.addEventListener("click", getUser);

username.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        getUser();
    }
});
