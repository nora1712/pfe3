/* ============ Base de données simulée (localStorage) ============ */
const DEPARTEMENTS = ["Informatique","Mathématiques","Physique","Génie Civil","Droit","Sciences Économiques","Médecine","Langue Française"];

const ETUDIANTS = [
  {matricule:"202531056999", password:"etu2025", nom:"AIT MOHAMED", prenom:"Lyes", dateNaissance:"2005-03-14", lieuNaissance:"Tizi-Ouzou", departement:"Informatique", annee:"L3", specialite:"Génie Logiciel", faculte:"Faculté des Sciences", email:"l.aitmohamed@ummto.dz", telephone:"+213 555 10 20 30", adresse:"Cité universitaire Hasnaoua, Tizi-Ouzou", anneeBac:2022, mentionBac:"Bien"},
  {matricule:"202435014252", password:"etu2024", nom:"BELKACEM", prenom:"Amina", dateNaissance:"2006-07-22", lieuNaissance:"Boghni", departement:"Mathématiques", annee:"L2", specialite:"Mathématiques Appliquées", faculte:"Faculté des Sciences", email:"a.belkacem@ummto.dz", telephone:"+213 555 33 44 55", adresse:"Boghni, Tizi-Ouzou", anneeBac:2023, mentionBac:"Très Bien"},
  {matricule:"202336018745", password:"etu2023", nom:"HAMMOUCHE", prenom:"Karim", dateNaissance:"2005-11-05", lieuNaissance:"Azazga", departement:"Physique", annee:"L1", specialite:"Tronc Commun SM", faculte:"Faculté des Sciences", email:"k.hammouche@ummto.dz", telephone:"+213 555 11 22 33", adresse:"Azazga, Tizi-Ouzou", anneeBac:2024, mentionBac:"Assez Bien"},
  {matricule:"202531099001", password:"etu2025", nom:"OUKACI", prenom:"Yacine", dateNaissance:"2004-05-19", lieuNaissance:"Draâ Ben Khedda", departement:"Génie Civil", annee:"L3", specialite:"Construction", faculte:"Faculté du Génie de la Construction", email:"y.oukaci@ummto.dz", telephone:"+213 555 77 88 99", adresse:"Draâ Ben Khedda, Tizi-Ouzou", anneeBac:2022, mentionBac:"Bien"},
  {matricule:"202435027889", password:"etu2024", nom:"MAMMERI", prenom:"Sonia", dateNaissance:"2006-01-30", lieuNaissance:"Tizi-Ouzou", departement:"Droit", annee:"L2", specialite:"Droit Public", faculte:"Faculté de Droit et des Sciences Politiques", email:"s.mammeri@ummto.dz", telephone:"+213 555 60 70 80", adresse:"Centre-ville, Tizi-Ouzou", anneeBac:2023, mentionBac:"Bien"}
];

const ADMINS = [
  {id:"admin.scolarite", password:"admin2026", nom:"BENALI", prenom:"Hocine", service:"Service Central de Scolarité", departement:"Tous"},
  {id:"admin.info", password:"admin2026", nom:"YAHIAOUI", prenom:"Nadia", service:"Scolarité — Faculté Informatique", departement:"Informatique"}
];

const TYPES_DEMANDE = ["Certificat de scolarité","Relevé de notes","Attestation de réussite","Diplôme provisoire","Attestation d'inscription","Convention de stage"];

// Demandes initiales
const DEMANDES_INIT = [
  {num:"DEM-2026-0001", matricule:"202531056999", type:"Certificat de scolarité", semestre:"S5", copies:2, motif:"Dossier de bourse", date:"2026-04-10", etat:"Traitée", reponse:"Document disponible au téléchargement.", document:"certificat_l3info_2026.pdf"},
  {num:"DEM-2026-0002", matricule:"202531056999", type:"Relevé de notes", semestre:"S5", copies:1, motif:"Candidature master", date:"2026-04-22", etat:"En cours", reponse:"", document:""},
  {num:"DEM-2026-0003", matricule:"202435014252", type:"Attestation d'inscription", semestre:"", copies:1, motif:"Visa étudiant", date:"2026-04-18", etat:"En attente", reponse:"", document:""},
  {num:"DEM-2026-0004", matricule:"202336018745", type:"Certificat de scolarité", semestre:"S2", copies:1, motif:"CNAS", date:"2026-04-05", etat:"Traitée", reponse:"Veuillez retirer le document.", document:"certificat_l1phy_2026.pdf"},
  {num:"DEM-2026-0005", matricule:"202531099001", type:"Convention de stage", semestre:"", copies:3, motif:"Stage SAA SPA", date:"2026-04-25", etat:"En attente", reponse:"", document:""},
  {num:"DEM-2026-0006", matricule:"202435027889", type:"Relevé de notes", semestre:"S3", copies:1, motif:"Dossier personnel", date:"2026-04-12", etat:"Refusée", reponse:"Délibérations non encore publiées.", document:""},
  {num:"DEM-2026-0007", matricule:"202531099001", type:"Attestation de réussite", semestre:"", copies:2, motif:"Recrutement", date:"2026-03-28", etat:"Traitée", reponse:"Document délivré.", document:"attestation_reussite_l2.pdf"}
];

const NOTIFS_INIT = [
  {id:1, date:"2026-04-20", titre:"Délibérations Semestre 5", message:"Les résultats des délibérations du semestre 5 seront publiés le 30 avril 2026.", cibleAnnee:"L3", cibleDep:"Informatique"},
  {id:2, date:"2026-04-15", titre:"Dépôt des conventions de stage", message:"Les étudiants de L3 sont invités à déposer leur convention de stage avant le 5 mai.", cibleAnnee:"L3", cibleDep:""},
  {id:3, date:"2026-04-10", titre:"Calendrier universitaire", message:"Le calendrier universitaire 2026 est disponible sur le site.", cibleAnnee:"", cibleDep:""}
];

const DB = {
  init(){
    if(!localStorage.demandes) localStorage.demandes = JSON.stringify(DEMANDES_INIT);
    if(!localStorage.notifs) localStorage.notifs = JSON.stringify(NOTIFS_INIT);
  },
  getDemandes(){return JSON.parse(localStorage.demandes||"[]")},
  setDemandes(d){localStorage.demandes = JSON.stringify(d)},
  getNotifs(){return JSON.parse(localStorage.notifs||"[]")},
  setNotifs(n){localStorage.notifs = JSON.stringify(n)},
  findEtudiant(mat){return ETUDIANTS.find(e=>e.matricule===mat)},
  findAdmin(id){return ADMINS.find(a=>a.id===id)},
  nextNum(){
    const ds = DB.getDemandes();
    const n = ds.length+1;
    return "DEM-2026-"+String(n).padStart(4,"0");
  }
};
DB.init();
