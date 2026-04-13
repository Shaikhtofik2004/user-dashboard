const grid = document.querySelector("#grid");
const searchInput = document.querySelector("#search");
const filter = document.querySelector("#filter");
const loader = document.querySelector("#loader");
const darkBtn = document.querySelector("#darkBtn");

const modal = document.querySelector("#modal");
const modalContent = document.querySelector("#modalContent");

let users = [];
let page = 1;

async function fetchUsers() {
    try {
        loader.style.display = "flex";
        grid.innerHTML = "";

        const res = await fetch(`https://randomuser.me/api/?results=20&page=${page}`);
        const data = await res.json();

        users = data.results;
        displayUsers(users);

    } catch (error) {
        grid.innerHTML = "<p>Something went wrong 😢</p>";
    } finally {
        loader.style.display = "none";
    }
}

function displayUsers(data) {
    grid.innerHTML = "";

    data.forEach(user => {
        const div = document.createElement("div");
        div.classList.add("card");

        div.innerHTML = `
      <img src="${user.picture.medium}">
      <h3>${user.name.first} ${user.name.last}</h3>
      <p>${user.email}</p>
    `;

        div.addEventListener("click", () => showModal(user));

        grid.appendChild(div);
    });
}

searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();

    const filtered = users.filter(user =>
        `${user.name.first} ${user.name.last}`.toLowerCase().includes(value)
    );

    displayUsers(filtered);
});

filter.addEventListener("change", () => {
    if (filter.value === "all") {
        displayUsers(users);
    } else {
        const filtered = users.filter(user => user.gender === filter.value);
        displayUsers(filtered);
    }
});

document.querySelector("#next").onclick = () => {
    page++;
    fetchUsers();
};

document.getElementById("prev").onclick = () => {
    if (page > 1) {
        page--;
        fetchUsers();
    }
};

function showModal(user) {
    modal.style.display = "flex";

    modalContent.innerHTML = `
    <img src="${user.picture.large}">
    <h2>${user.name.first} ${user.name.last}</h2>
    <p>Email: ${user.email}</p>
    <p>Phone: ${user.phone}</p>
    <p>Location: ${user.location.city}, ${user.location.country}</p>
  `;
}

modal.onclick = () => {
    modal.style.display = "none";
};

darkBtn.onclick = () => {
    document.body.classList.toggle("dark");
};

fetchUsers();