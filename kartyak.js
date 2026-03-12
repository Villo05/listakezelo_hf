import kartyaMegjelenit from "./kartya.js";

export function kartyakMegjelenit(lista){

    const article = document.querySelector("article");
    article.innerHTML = "";
    lista.forEach(konyv => {
    kartyaMegjelenit(article, konyv);
    });

}