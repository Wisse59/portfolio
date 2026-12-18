// La navbar apparait lorsque l'utilisateur descend dans la page et se cache quand il remonte

const navbar = document.querySelector("nav");
let scroll = window.scrollY;

window.addEventListener ("scroll", (e) => {
    if ((window.scrollY < scroll) && (window.scrollY > 100)) {
        navbar.style.top = "-48px";
    } else {
        navbar.style.top = "0px";
    }

    scroll = window.scrollY; // Stocker la valeur du précédent niveau de scroll pour savoir si l'on est monté ou descendu
    console.log(window.scrollY);
    
});