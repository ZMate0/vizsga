let edzesek = [
    {
        id: 1,
        nev: "Erőnléti edzés",
        edzo: "Kovács Péter",
        szabad_hely: 5
    },
    {
        id: 2,
        nev: "Személyi edzés",
        edzo: "Szabó Anna",
        szabad_hely: 2
    },
    {
        id: 3,
        nev: "Csoportos edzés",
        edzo: "Nagy Gábor",
        szabad_hely: 10
    }
];

function edzesekMegjelenitese() {

    let tartalom = "";

    for (let i = 0; i < edzesek.length; i++) {

        tartalom += `
            <div>
                <h3>${edzesek[i].nev}</h3>
                <p>Edző: ${edzesek[i].edzo}</p>
                <p>Szabad helyek: ${edzesek[i].szabad_hely}</p>

                <button onclick="foglalas(${edzesek[i].id})">
                    Foglalás
                </button>
            </div>
            <hr>
        `;
    }

    document.getElementById("edzesek").innerHTML = tartalom;
}

function foglalas(id) {

    for (let i = 0; i < edzesek.length; i++) {

        if (edzesek[i].id == id) {

            if (edzesek[i].szabad_hely > 0) {

                edzesek[i].szabad_hely--;

                alert("Sikeres foglalás!");

            } else {

                alert("Nincs több szabad hely!");

            }
        }
    }

    edzesekMegjelenitese();
}

edzesekMegjelenitese();