function abrirLogin() {
    document.getElementById("loginBox").style.display = "block";
}

function mostrarCadastro() {
    document.getElementById("registerBox").style.display = "block";
}

// LOGIN
function login() {
    fetch("/login", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({
            username: loginUser.value,
            password: loginPass.value
        })
    })
    .then(r=>r.json())
    .then(data=>{
        if(data.success) alert("Login OK");
        else alert("Erro");
    });
}

// CADASTRO
function register() {
    fetch("/register", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({
            username: regUser.value,
            password: regPass.value
        })
    })
    .then(()=>alert("Cadastrado!"));
}

// ADD PET
function addPet() {
    fetch("/add-pet", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({
            name: petName.value,
            description: petDesc.value,
            image: petImg.value,
            status: petStatus.value
        })
    })
    .then(()=>loadPets());
}

// LISTAR PETS
function loadPets() {
    fetch("/pets")
    .then(r=>r.json())
    .then(data=>{
        let html = "";
        data.forEach(p=>{
            html += `
            <div class="card">
                <img src="${p.image}">
                <h3>${p.name}</h3>
                <p>${p.description}</p>
                <span>${p.status}</span>
            </div>`;
        });
        document.getElementById("pets").innerHTML = html;
    });
}

loadPets();