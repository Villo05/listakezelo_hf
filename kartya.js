export default function kartyaMegjelenit(szuloElem, adat){

    const kartya = document.createElement("div");
    kartya.classList.add("kartya");

    kartya.innerHTML = `

        <h3>${adat.iro}</h3>
        <h4>${adat.cim}</h4>
        <img src="${adat.kep}">
        <p>${adat.mufaj}</p>
        <p>Kiadás éve: ${adat.kiadasEve}</p>
        <p>${adat.tartalom}</p>

    `;

    kartya.addEventListener("click", function(){
        console.log("Író:", adat.iro);
        console.log("Cím:", adat.cim);
        console.log("");
    });
    szuloElem.appendChild(kartya);

}