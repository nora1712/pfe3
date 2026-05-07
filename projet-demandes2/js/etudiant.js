const Etudiant = {
  protect(){
    const e = Auth.currentEtudiant();
    if(!e){ location.href="../login.html"; }
  },
  renderHeader(){
    const e = Auth.currentEtudiant(); if(!e) return;
    const lang = I18n.current();
    const T = (k)=>TRANSLATIONS[lang][k];
    document.getElementById("header-placeholder").innerHTML = `
      <div class="topbar"><div class="container topbar-inner">
        <span>${T("topbar.ministry")}</span>
        <div class="lang-switch">
          <button data-lang="fr">FR</button><button data-lang="en">EN</button><button data-lang="ar">عربية</button>
        </div>
      </div></div>
      <header class="main-header"><div class="container header-inner">
        <a href="dashboard.html" class="brand">
          <img src="../img/logo-ummto.png" class="logo" alt="UMMTO">
          <div class="brand-text"><strong>Université Mouloud Mammeri</strong><span>Espace Étudiant</span></div>
        </a>
        <nav class="main-nav">
          <a href="dashboard.html">${T("menu.dash")}</a>
          <a href="nouvelle-demande.html">${T("menu.new")}</a>
          <a href="mes-demandes.html">${T("menu.mine")}</a>
          <a href="notifications.html">${T("menu.notif")}</a>
          <a href="profil.html">${T("menu.profil")}</a>
          <a href="aide.html">${T("menu.help")}</a>
          <span class="user-chip"><span class="av">${e.prenom[0]}${e.nom[0]}</span>${e.prenom} ${e.nom}</span>
          <a href="#" class="btn-login logout-btn" onclick="Auth.logout();return false;">${T("menu.logout")}</a>
        </nav>
      </div></header>`;
    document.querySelectorAll(".lang-switch button").forEach(b=>b.onclick=()=>{I18n.set(b.dataset.lang); Etudiant.renderHeader();});
    I18n.set(I18n.current());
  },
  myDemandes(){
    const e = Auth.currentEtudiant();
    return DB.getDemandes().filter(d=>d.matricule===e.matricule).sort((a,b)=>b.date.localeCompare(a.date));
  },
  badge(etat){
    const map={"En attente":"badge-attente","En cours":"badge-cours","Traitée":"badge-traite","Refusée":"badge-refus"};
    return `<span class="badge ${map[etat]||""}">${etat}</span>`;
  },
  renderDashboard(){
    const e = Auth.currentEtudiant();
    document.getElementById("welcome").textContent = `Bienvenue ${e.prenom} ${e.nom} — ${e.annee} ${e.specialite}`;
    const ds = Etudiant.myDemandes();
    s_total.textContent = ds.length;
    s_attente.textContent = ds.filter(d=>d.etat==="En attente").length;
    s_traite.textContent = ds.filter(d=>d.etat==="Traitée").length;
    s_refus.textContent = ds.filter(d=>d.etat==="Refusée").length;
    const recent = ds.slice(0,5);
    document.getElementById("recent-table").innerHTML =
      `<tr><th>N°</th><th>Type</th><th>Date</th><th>État</th></tr>` +
      (recent.length? recent.map(d=>`<tr><td>${d.num}</td><td>${d.type}</td><td>${d.date}</td><td>${Etudiant.badge(d.etat)}</td></tr>`).join("")
       :`<tr><td colspan="4" style="text-align:center;color:#777">Aucune demande</td></tr>`);
  },
  submitDemande(data){
    const e = Auth.currentEtudiant();
    const ds = DB.getDemandes();
    ds.push({num:DB.nextNum(), matricule:e.matricule, type:data.type, semestre:data.semestre, copies:data.copies, motif:data.motif, date:new Date().toISOString().slice(0,10), etat:"En attente", reponse:"", document:""});
    DB.setDemandes(ds);
  },
  renderMesDemandes(filtre=""){
    let ds = Etudiant.myDemandes();
    if(filtre) ds = ds.filter(d=>d.etat===filtre);
    document.getElementById("tbl-demandes").innerHTML =
      `<tr><th>N°</th><th>Type</th><th>Motif</th><th>Date</th><th>État</th><th>Document</th></tr>` +
      (ds.length? ds.map(d=>`<tr><td>${d.num}</td><td>${d.type}</td><td>${d.motif}</td><td>${d.date}</td><td>${Etudiant.badge(d.etat)}</td><td>${d.document?`<a href="#" onclick="alert('Téléchargement simulé : ${d.document}');return false;">Télécharger</a>`:"—"}</td></tr>`).join("")
       :`<tr><td colspan="6" style="text-align:center;color:#777">Aucune demande</td></tr>`);
  },
  renderProfil(){
    const e = Auth.currentEtudiant();
    const fields = [
      ["Matricule",e.matricule],["Nom",e.nom],["Prénom",e.prenom],
      ["Date de naissance",e.dateNaissance],["Lieu de naissance",e.lieuNaissance],
      ["Faculté",e.faculte],["Département",e.departement],
      ["Niveau",e.annee],["Spécialité",e.specialite],
      ["Email institutionnel",e.email],["Téléphone",e.telephone],
      ["Adresse",e.adresse],["Année du baccalauréat",e.anneeBac],["Mention",e.mentionBac]
    ];
    document.getElementById("profil").innerHTML = fields.map(([l,v])=>`<div class="field"><label>${l}</label><span>${v}</span></div>`).join("");
  },
  renderNotifs(){
    const e = Auth.currentEtudiant();
    const all = DB.getNotifs().filter(n=>(!n.cibleAnnee||n.cibleAnnee===e.annee)&&(!n.cibleDep||n.cibleDep===e.departement));
    document.getElementById("notifs").innerHTML = all.length? all.map(n=>`
      <div class="notif-item"><h4>${n.titre}</h4><p>${n.message}</p><div class="meta">${n.date} — Service de scolarité</div></div>`).join("")
      :`<p class="muted">Aucune notification.</p>`;
  }
};
