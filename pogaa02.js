// Izveido mmainīgo punkti un sākumāpiešķir tam vērtību 0
var punkti = 0;
// Uzstāda spēles ilgumu 15 sekundes
var laiks = 15;
// Mainīgais, kurā ir glabāts taimeris
var taimeris;

// Nolasa rekordu no localStorage ( ja rekorda nav, tad 0 )
var rekords = localStorage.getItem("rekords") || 0;

// Parāda rekorda vērtību HTML elementā
document.getElementById("rekords").innerHTML = rekords;

// Izsaukta funkcija, kad lietotājs uzspiež uz pogas
function klikskis() {

    // Palielina punktu skaitu par 1
    punkti++;

    //  Atjauno punktu skaitu ekrānā
    document.getElementById("punkti").innerHTML = punkti;
    
    // Pārbauda, vai jaunais rezultāts ir lielāks par rekordu
    if (punkti > rekords) {
        // Ja lielāks, tad rekords kļūst vienāds ar punktu skaitu
        rekords = punkti;
        // Atjauno rekorda attēlojumu ekrānā
        document.getElementById("rekords").innerHTML = rekords;
        // Saglabā jaunu rekordu pārlūkprogrammas atmiņā
        localStorage.setItem("rekords", rekords);
    }
    // Iegūst spēles laukuma elementu
    var laukums = document.getElementById("laukums");

    // Izvēlas nejaušu X koordinātu pogai
    var x = Math.random() * (laukums.clientWidth - 120);
    // Izvēlas nejaušu Y koordinātu pogai
    var y = Math.random() * (laukums.clientHeight - 60);

    // Pārvieto pogu uxz jauno X pozīciju
    document.getElementById("poga").style.left = x + "px";
    // Pārvueto pogu uz jauno Y pozīciju
    document.getElementById("poga").style.top = y + "px";
}
// Funkcija, kas sāk jaunu spēli
function saktSpele() {
    // Atleik punktus uz 0
    punkti = 0;
    // Atliek laiku uz 15 sekundēm
    laiks = 15;
    
    // Parāda atjaunoto punktu skaitu
    document.getElementById("punkti").innerHTML = punkti;
    // Parāda atjaunoto laiku
    document.getElementById("laiks").innerHTML = laiks;

    // Novieto pogu laukumu centrā
    document.getElementById("poga").style.left = "50%";
    // Novieto pogu laukuma centrā vertikāli
    document.getElementById("poga").style.top = "50%";
    // Izmanto transform, lai poga būtu precīzi centrā
    document.getElementById("poga").style.transform = "translate(-50%, -50%)";

    // Aptur iepriekšējo taimeri, ja tāds darbojas
    clearInterval(taimeris);
    // Izveido janu taimeri, kas katru sekundi izsauc funkciju "skaititLaiku"
    taimeris = setInterval(skaititLaiku, 1000);
}

// Samazina laiku katru sekundi
function skaititLaiku() {

    // Samazina laiku par vienu sekundi
    laiks--;
    // Atjauno laika attēlojumu ekrānā
    document.getElementById("laiks").innerHTML = laiks;

    // Pārbauda, vai laiks ir beidzies
    if (laiks <= 0) {
        // Aptur taimeri
        clearInterval(taimeris);
        // Parāda paziņojumu par spēles beigām un iegūtajiem punktiem
        alert("Spēle beigusies! Tu savāci " + punkti + " punktus.");
    }
}
// Automātiski sāk spēli, kad lapa tiek atvērta
saktSpele();