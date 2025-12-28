let passwortFeld = document.getElementById("meinPasswort");

let buttonPruefen = document.getElementById("btnCheck");

let buttonReset = document.getElementById("btnReset");

let thermometer = document.getElementById("thermometer");

let ausgabe = document.getElementById("ausgabeText")

passwortFeld.addEventListener("input", passwortCheck);

function passwortCheck (){
    let passwort = passwortFeld.value;
    let punkte = 0;

    if ( passwort.length >= 10) {
        punkte = punkte + 1;
    }
    if ( passwort.match(/[0-9]/)) {
        punkte = punkte + 1;
    }   
    if ( passwort.match(/[!@#$%^&*(),.?":{}|<>]/)){
        punkte = punkte +1;
   
    }

    ausgabe.innerText = "Dein Passwort hat " + punkte + " von 3 Punkte.";

    if (punkte <= 1) {
        thermometer.innerText = "Schwach";
        thermometer.style.color = "red";
    }

    else if (punkte == 2) {
        thermometer.innerText = "Mittel";
        thermometer.style.color = "orange"; 
    }
    else {
        thermometer.innerText = "Super sicher!";
        thermometer.style.color = "green";
    }
}

     buttonPruefen.addEventListener("click", zeigeErgebnis);

    function zeigeErgebnis() {
        let passwort = passwortFeld.value;

        if ( passwort == "") {
            alert("Hey! Du hast noch nichts getippt 😜")
        } else {
            alert("Prüfung fertig! Dein Ergebnis steht auf dem Thermometer ")
        }

    buttonReset.addEventListener("click", allesLoeschen)
    
    function allesLoeschen() {
        passwortFeld.value = "";
        ausgabe.innerText = "";

        thermometer.innerText = "🌡️";
        thermometer.style.color = "black";
    }
    }


    
    

