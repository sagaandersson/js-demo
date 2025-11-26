let people = ["Olle", "Lisa", "Kalle", "Elin", "Johan", "Linda"];

const nameList = document.getElementById("nameList");
const nameInput = document.getElementById("nameInput");
const addBtn = document.getElementById("addBtn");
const resetBtn = document.getElementById("resetBtn");

function renderList() {
    nameList.innerHTML = "";

    people.forEach((person, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <span>${person}</span>
            <div>
                <button class="btn green" onclick="editName(${index})">✎</button>
                <button class="btn red" onclick="removeName(${index})">✖</button>
            </div>
        `;

        nameList.appendChild(li);
    });
}

function addName() {
    const value = nameInput.value.trim();
    if (value !== "") {
        people.push(value);
        nameInput.value = "";
        renderList();
    }
}

function removeName(index) {
    people.splice(index, 1);
    renderList();
}

function editName(index) {
    const newName = prompt("Redigera namnet:", people[index]);
    if (newName !== null && newName.trim() !== "") {
        people[index] = newName.trim();
        renderList();
    }
}

addBtn.addEventListener("click", addName);
resetBtn.addEventListener("click", () => {
    people = [];
    renderList();
});

renderList();
