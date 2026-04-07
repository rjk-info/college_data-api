let url = "http://universities.hipolabs.com/search?country=India";

let btn = document.querySelector("button");
btn.addEventListener("click", async () => {
    let state = document.querySelector("input").value;
    let colArr = await getCollege(state);
    show(colArr);

});

function show(colArr) {
    let list = document.querySelector("#list");
    list.innerText = "";
    for (let col of colArr) {
        let li = document.createElement("li");
        li.innerText = col.name;
        list.appendChild(li);
    }
}



async function getCollege(state) {
    try {
        let res = await axios.get(url);
        let filtered = res.data.filter((col) => {
            return col["state-province"] &&
                col["state-province"].toLowerCase().includes(state.toLowerCase());
        });
        return filtered;
        // return res.data;
    } catch (err) {
        console.log("error is", err);
        return [];
    }
}

