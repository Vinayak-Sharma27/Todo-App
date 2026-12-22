let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");

function addTask() {
    if (inp.value.trim() === "") {
        return;
    }

    let item = document.createElement("li");
    item.innerText = inp.value;

    let delBtn = document.createElement("button");
    delBtn.innerText = "delete";
    delBtn.classList.add("delete");

    item.appendChild(delBtn);
    ul.appendChild(item);

    inp.value = "";
}

btn.addEventListener("click", function() {
    addTask();
});


inp.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

ul.addEventListener("click", function(event) {
    if (event.target.nodeName == "BUTTON") {
        let itm = event.target.parentElement;
        itm.remove();
    }
});
