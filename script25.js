function berechneGehalt(){
    let bruttogehalt = Number(document.getElementById("brutto").value);
    let steuerKlasse = Number(document.getElementById("steuerklasse").value);
    let kirchensteurSatz = Number(document.getElementById("kirche").value);
    
    // Sozialversicherungsbeiträge
    let rentenVersicherung = bruttogehalt * 0.093;
    let arbeitslosenVersicherung = bruttogehalt * 0.013;
    let krankenVersicherung = bruttogehalt * 0.073;
    let pflegeVersicherung = bruttogehalt * 0.01525;
    let sozialVersicherungsBeitraege = rentenVersicherung + arbeitslosenVersicherung + krankenVersicherung + pflegeVersicherung;

    // Lohnsteuer berechnen
    let steuersatz = 0;
    if(steuerKlasse === 1){ steuersatz = 0.20; }
    else if(steuerKlasse === 2){ steuersatz = 0.18; }
    else if(steuerKlasse === 3){ steuersatz = 0.12; }
    else if(steuerKlasse === 4){ steuersatz = 0.18; }
    else if(steuerKlasse === 5){ steuersatz = 0.26; }

    let lohnSteuer = bruttogehalt * steuersatz;

    // Kirchensteuer berechnen
    let kirchenSteuer = lohnSteuer * kirchensteurSatz; 

    // Nettogehalt berechnen
    let nettoGehalt = bruttogehalt - sozialVersicherungsBeitraege - lohnSteuer - kirchenSteuer;

    // Datum & Uhrzeit holen
    const jetzt = new Date();
    let datum = jetzt.toLocaleDateString("de-DE");
    let stunden = String(jetzt.getHours()).padStart(2, '0');
    let minuten = String(jetzt.getMinutes()).padStart(2, '0');
    let uhrzeit = stunden + ":" + minuten;

    // Ergebnis anzeigen
    document.getElementById("ergebnis").innerHTML =
        "<strong>Gehaltsabrechnung</strong><br>" +
        "Erstellt am: " + datum + " um " + uhrzeit + " Uhr<br><br>" +
        "Bruttogehalt: " + bruttogehalt.toFixed(2) + " €<br><br>" +
        "<strong>Sozialversicherungsbeiträge:</strong><br>" +
        "&nbsp;&nbsp;Rentenversicherung: " + rentenVersicherung.toFixed(2) + " €<br>" +
        "&nbsp;&nbsp;Arbeitslosenversicherung: " + arbeitslosenVersicherung.toFixed(2) + " €<br>" +
        "&nbsp;&nbsp;Krankenversicherung: " + krankenVersicherung.toFixed(2) + " €<br>" +
        "&nbsp;&nbsp;Pflegeversicherung: " + pflegeVersicherung.toFixed(2) + " €<br>" +
        "&nbsp;&nbsp;<strong>Gesamt: " + sozialVersicherungsBeitraege.toFixed(2) + " €</strong><br><br>" +
        "Lohnsteuer: " + lohnSteuer.toFixed(2) + " €<br>" +
        "Kirchensteuer: " + kirchenSteuer.toFixed(2) + " €<br><br>" +
        "<strong>Nettogehalt: " + nettoGehalt.toFixed(2) + " €</strong>";
}
