const Admin = {
  protect(){ if(!Auth.currentAdmin()) location.href="../login.html"; },
  renderHeader(){
    const a = Auth.currentAdmin(); if(!a) return;
    const lang = I18n.current();
    const T=(k)=>TRANSLATIONS[lang][k];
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
          <div class="brand-text"><strong>Université Mouloud Mammeri</strong><span>Espace Administrateur — ${a.service}</span></div>
        </a>
        <nav class="main-nav">
          <a href="dashboard.html">${T("menu.dash")}</a>
          <a href="demandes.html">${T("menu.req")}</a>
          <a href="statistiques.html">${T("menu.stat")}</a>
          <a href="notifications.html">${T("menu.notif")}</a>
          <a href="aide.html">${T("menu.help")}</a>
          <span class="user-chip"><span class="av">${a.prenom[0]}${a.nom[0]}</span>${a.prenom} ${a.nom}</span>
          <a href="#" class="btn-login logout-btn" onclick="Auth.logout();return false;">${T("menu.logout")}</a>
        </nav>
      </div></header>`;
    document.querySelectorAll(".lang-switch button").forEach(b=>b.onclick=()=>{I18n.set(b.dataset.lang); Admin.renderHeader();});
    I18n.set(I18n.current());
  },
  scopedDemandes(){
    const a = Auth.currentAdmin();
    let ds = DB.getDemandes();
    if(a.departement!=="Tous"){
      const mats = ETUDIANTS.filter(e=>e.departement===a.departement).map(e=>e.matricule);
      ds = ds.filter(d=>mats.includes(d.matricule));
    }
    return ds;
  },
  badge:Etudiant.badge?Etudiant.badge:(etat)=>{
    const map={"En attente":"badge-attente","En cours":"badge-cours","Traitée":"badge-traite","Refusée":"badge-refus"};
    return `<span class="badge ${map[etat]||""}">${etat}</span>`;
  },
  enrich(d){const e=DB.findEtudiant(d.matricule); return {...d, etu:e}},
  renderDashboard(){
    const a = Auth.currentAdmin();
    document.getElementById("adm-welcome").textContent = `${a.prenom} ${a.nom} — ${a.service}`;
    const ds = Admin.scopedDemandes();
    a_total.textContent = ds.length;
    a_attente.textContent = ds.filter(d=>d.etat==="En attente").length;
    a_cours.textContent = ds.filter(d=>d.etat==="En cours").length;
    a_traite.textContent = ds.filter(d=>d.etat==="Traitée").length;
    const recent = [...ds].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,8).map(Admin.enrich);
    document.getElementById("adm-recent").innerHTML =
      `<tr><th>N°</th><th>Étudiant</th><th>Département</th><th>Type</th><th>Date</th><th>État</th></tr>` +
      recent.map(d=>`<tr><td>${d.num}</td><td>${d.etu.prenom} ${d.etu.nom}</td><td>${d.etu.departement}</td><td>${d.type}</td><td>${d.date}</td><td>${Admin.badge(d.etat)}</td></tr>`).join("");
  },
  initFilters(){
    const fType = document.getElementById("f-type");
    TYPES_DEMANDE.forEach(t=>fType.innerHTML+=`<option>${t}</option>`);
    const fDep = document.getElementById("f-dep");
    DEPARTEMENTS.forEach(d=>fDep.innerHTML+=`<option>${d}</option>`);
    ["f-search","f-type","f-dep","f-annee","f-etat","f-tri"].forEach(id=>{
      document.getElementById(id).addEventListener("input", Admin.renderDemandes);
      document.getElementById(id).addEventListener("change", Admin.renderDemandes);
    });
  },
  renderDemandes(){
    const q = (document.getElementById("f-search").value||"").toLowerCase();
    const t = document.getElementById("f-type").value;
    const dep = document.getElementById("f-dep").value;
    const an = document.getElementById("f-annee").value;
    const et = document.getElementById("f-etat").value;
    const tri = document.getElementById("f-tri").value;
    let ds = Admin.scopedDemandes().map(Admin.enrich);
    if(q) ds = ds.filter(d=>d.etu.matricule.includes(q)||d.etu.nom.toLowerCase().includes(q)||d.etu.prenom.toLowerCase().includes(q));
    if(t) ds = ds.filter(d=>d.type===t);
    if(dep) ds = ds.filter(d=>d.etu.departement===dep);
    if(an) ds = ds.filter(d=>d.etu.annee===an);
    if(et) ds = ds.filter(d=>d.etat===et);
    ds.sort((a,b)=> tri==="recent"? b.date.localeCompare(a.date) : a.date.localeCompare(b.date));
    document.getElementById("adm-demandes").innerHTML =
      `<tr><th>N°</th><th>Matricule</th><th>Étudiant</th><th>Dép.</th><th>Année</th><th>Type</th><th>Date</th><th>État</th><th>Action</th></tr>` +
      (ds.length? ds.map(d=>`<tr>
         <td>${d.num}</td><td>${d.etu.matricule}</td>
         <td>${d.etu.prenom} ${d.etu.nom}</td><td>${d.etu.departement}</td>
         <td>${d.etu.annee}</td><td>${d.type}</td><td>${d.date}</td>
         <td>${Admin.badge(d.etat)}</td>
         <td><button class="btn-secondary" onclick="Admin.openModal('${d.num}')">Traiter</button></td>
       </tr>`).join("")
       :`<tr><td colspan="9" style="text-align:center;color:#777">Aucune demande</td></tr>`);
  },
  openModal(num){
    const d = DB.getDemandes().find(x=>x.num===num); if(!d) return;
    const e = DB.findEtudiant(d.matricule);
    document.getElementById("m-num").textContent = num;
    document.getElementById("m-info").innerHTML = `
      <p><b>Étudiant :</b> ${e.prenom} ${e.nom} (${e.matricule})</p>
      <p><b>Département :</b> ${e.departement} — ${e.annee}</p>
      <p><b>Type :</b> ${d.type} — <b>Motif :</b> ${d.motif}</p>`;
    document.getElementById("m-etat").value = d.etat;
    document.getElementById("m-rep").value = d.reponse||"";
    document.getElementById("m-doc").value = d.document||"";
    document.getElementById("modal").classList.remove("hidden");
    document.getElementById("modal").dataset.num = num;
  },
  closeModal(){document.getElementById("modal").classList.add("hidden")},
  saveTraitement(){
    const num = document.getElementById("modal").dataset.num;
    const ds = DB.getDemandes();
    const d = ds.find(x=>x.num===num); if(!d) return;
    d.etat = document.getElementById("m-etat").value;
    d.reponse = document.getElementById("m-rep").value;
    d.document = document.getElementById("m-doc").value;
    DB.setDemandes(ds);
    Admin.closeModal();
    Admin.renderDemandes();
    alert("Demande mise à jour.");
  },
  renderStats(){
    const ds = Admin.scopedDemandes();
    const total = ds.length||1;
    document.getElementById("stat-cards").innerHTML = `
      <div class="stat-card"><span class="stat-num">${ds.length}</span><span>Total</span></div>
      <div class="stat-card"><span class="stat-num">${ds.filter(d=>d.etat==='Traitée').length}</span><span>Traitées</span></div>
      <div class="stat-card"><span class="stat-num">${ds.filter(d=>d.etat==='En attente').length}</span><span>En attente</span></div>
      <div class="stat-card"><span class="stat-num">${ds.filter(d=>d.etat==='Refusée').length}</span><span>Refusées</span></div>`;
    const byType = {}; TYPES_DEMANDE.forEach(t=>byType[t]=ds.filter(d=>d.type===t).length);
    document.getElementById("bar-type").innerHTML = Object.entries(byType).map(([k,v])=>`
      <div class="bar-row"><span>${k}</span><div class="bar-track"><div class="bar-fill" style="width:${(v/total)*100}%"></div></div><span>${v}</span></div>`).join("");
    const byDep = {}; DEPARTEMENTS.forEach(dp=>{
      const mats = ETUDIANTS.filter(e=>e.departement===dp).map(e=>e.matricule);
      byDep[dp] = ds.filter(d=>mats.includes(d.matricule)).length;
    });
    document.getElementById("bar-dep").innerHTML = Object.entries(byDep).map(([k,v])=>`
      <div class="bar-row"><span>${k}</span><div class="bar-track"><div class="bar-fill" style="width:${(v/total)*100}%"></div></div><span>${v}</span></div>`).join("");
  },
  fillNotifForm(){
    const dep = document.getElementById("n-dep");
    DEPARTEMENTS.forEach(d=>dep.innerHTML+=`<option>${d}</option>`);
  },
  diffuseNotif(d){
    const ns = DB.getNotifs();
    ns.unshift({id:Date.now(), date:new Date().toISOString().slice(0,10), titre:d.titre, message:d.msg, cibleAnnee:d.annee, cibleDep:d.dep});
    DB.setNotifs(ns);
  },
  renderNotifHist(){
    const ns = DB.getNotifs();
    document.getElementById("hist").innerHTML = ns.map(n=>`
      <div class="notif-item"><h4>${n.titre}</h4><p>${n.message}</p>
      <div class="meta">${n.date} — Cible : ${n.cibleAnnee||"toutes années"} / ${n.cibleDep||"tous départements"}</div></div>`).join("");
  }
};
