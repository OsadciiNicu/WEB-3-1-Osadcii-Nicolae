
let elevi = JSON.parse(localStorage.getItem("elevi")) || [];

const formular = document.getElementById("elevForm");
const lista = document.getElementById("listaElevi");
const mesaj = document.getElementById("mesaj");

function salveazaElevi() {
    localStorage.setItem("elevi", JSON.stringify(elevi));
}

function afiseazaElevi() {
    lista.innerHTML = "";

    document.getElementById("total").textContent =
        "Număr total de elevi: " + elevi.length;

    if (elevi.length === 0) {
        lista.innerHTML = "<p>Nu există elevi înregistrați.</p>";
        return;
    }

    elevi.forEach(elev => {
        const card = document.createElement("div");
        card.className = "col-md-4";

        card.innerHTML = `
            <div class="card p-3 h-100">
                <h5>${elev.nume}</h5>
                <p>Vârstă: ${elev.varsta}</p>
                <p>Grupă: ${elev.grupa}</p>
                <p>Email: ${elev.email}</p>
                <button class="btn btn-danger sterge">Șterge</button>
            </div>
        `;

        card.querySelector(".sterge").addEventListener("click", () => {
            stergeElev(elev.id);
        });

        lista.appendChild(card);
    });
}

formular.addEventListener("submit", function(event) {
    event.preventDefault();

    const nume = document.getElementById("nume").value.trim();
    const varsta = Number(document.getElementById("varsta").value);
    const grupa = document.getElementById("grupa").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!nume || !varsta || !grupa || !email) {
        mesaj.textContent = "Completați toate câmpurile!";
        mesaj.className = "text-danger mt-3";
        return;
    }

    if (!Number.isFinite(varsta) || varsta <= 0) {
        mesaj.textContent = "Vârsta trebuie să fie un număr pozitiv!";
        mesaj.className = "text-danger mt-3";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        mesaj.textContent = "Introduceți un email valid!";
        mesaj.className = "text-danger mt-3";
        return;
    }

    const elev = {
        id: Date.now(),
        nume: nume,
        varsta: varsta,
        grupa: grupa,
        email: email
    };

    elevi.push(elev);

    salveazaElevi();
    afiseazaElevi();

    formular.reset();

    mesaj.textContent = "Elev adăugat cu succes!";
    mesaj.className = "text-success mt-3";
});

function stergeElev(id) {
    elevi = elevi.filter(elev => elev.id !== id);

    salveazaElevi();
    afiseazaElevi();
}

afiseazaElevi();
