import { kartyakMegjelenit } from "./kartyak.js";

export function rendezes(lista){

    document.getElementById("iro_no").onclick = function(){
    lista.sort((a,b)=> a.iro.localeCompare(b.iro));
    kartyakMegjelenit(lista);
    };

    document.getElementById("iro_csokk").onclick = function(){
    lista.sort((a,b)=> b.iro.localeCompare(a.iro));
    kartyakMegjelenit(lista);
    };

    document.getElementById("ev_no").onclick = function(){
    lista.sort((a,b)=> a.kiadasEve - b.kiadasEve);
    kartyakMegjelenit(lista);
    };

    document.getElementById("ev_csokk").onclick = function(){
    lista.sort((a,b)=> b.kiadasEve - a.kiadasEve);
    kartyakMegjelenit(lista);
    };

}

export function szures(lista){

    const gombok = document.querySelectorAll(".szures button");
    gombok.forEach(gomb => {
        gomb.addEventListener("click", function(){
        const mufaj = gomb.innerText;
            if(mufaj === "összes"){
                kartyakMegjelenit(lista);
                return;
            }
            const szurt = lista.filter(k => k.mufaj === mufaj);
            kartyakMegjelenit(szurt);
        });

    });

}