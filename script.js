function calcul(){
    const nom = document.getElementById("nom").value || "";
    const prenom = document.getElementById("prenom").value || "";
    const sexe = document.getElementById("sexe").value;
    const years = Number(document.getElementById("years").value) || 0;
    const conjoint = document.getElementById("conjoint").value;

    const birth = new Date(document.getElementById("dateN").value);
    const today = new Date();
    const age = (birth != "Invalid Date") ? today.getFullYear() - birth.getFullYear() : 0;

    const legalAge = (sexe === "H") ? 60 : 55;
    if(age < legalAge){
        alert("الرفض: العمر غير كافٍ / Refus: âge insuffisant");
        return;
    }

    let decision = "";
    if(years < 5) decision = "رفض (سنوات قليلة) / Refus";
    else if(years < 15) decision = "قبول (Allocation)";
    else decision = "قبول (Pension)";

    let taux = years * 2.5;
    if(taux > 80) taux = 80;

    const y1 = Number(document.getElementById("y1").value) || 0;
    const y2 = Number(document.getElementById("y2").value) || 0;
    const y3 = Number(document.getElementById("y3").value) || 0;
    const y4 = Number(document.getElementById("y4").value) || 0;
    const y5 = Number(document.getElementById("y5").value) || 0;
    const spmm = (y1+y2+y3+y4+y5)/5;

    const ap = spmm * (taux/100);
    const as = ap*0.02;

    let irg = 0;
    if(ap >= 20000 && ap <= 30000) irg = ap*0.05;
    if(ap > 30000) irg = ap*0.10;

    const maj = (conjoint==="O")?2500:0;
    let net = ap - as - irg + maj;

    if(net>200000) net=200000;
    if(decision.includes("Pension") && net<15000) net=15000;

    // عرض في الصفحة
    document.getElementById("notifDisplay").style.display="block";
    document.getElementById("outName").innerText = nom+" "+prenom;
    document.getElementById("outAge").innerText = age;
    document.getElementById("outYears").innerText = years;
    document.getElementById("outDecision").innerText = decision;
    document.getElementById("outTaux").innerText = taux+"%";
    document.getElementById("outSPMM").innerText = spmm+" DA";
    document.getElementById("outAP").innerText = ap+" DA";
    document.getElementById("outAS").innerText = as+" DA";
    document.getElementById("outIRG").innerText = irg+" DA";
    document.getElementById("outMaj").innerText = maj+" DA";
    document.getElementById("outNet").innerText = net+" DA";

    // تعبئة بيانات الطباعة
    document.getElementById("r_num").innerText = document.getElementById("numDoss").value;
    document.getElementById("r_name").innerText = nom+" "+prenom;
    document.getElementById("r_birth").innerText = document.getElementById("dateN").value;
    document.getElementById("r_sex").innerText = (sexe==="H")?"رجل / Homme":"امرأة / Femme";
    document.getElementById("r_years").innerText = years;
    document.getElementById("r_spmm").innerText = spmm;
    document.getElementById("r_ap").innerText = ap;
    document.getElementById("r_as").innerText = as;
    document.getElementById("r_irg").innerText = irg;
    document.getElementById("r_maj").innerText = maj;
    document.getElementById("r_net").innerText = net;
}

function printPaper() {
    document.getElementById("printArea").style.display = "block"; 
    window.print();
}

