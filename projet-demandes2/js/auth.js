const Auth = {
  loginEtudiant(mat,pwd){
    const e = DB.findEtudiant(mat);
    if(!e) return {ok:false, msg:"Matricule introuvable."};
    if(e.password!==pwd) return {ok:false, msg:"Mot de passe incorrect."};
    sessionStorage.session = JSON.stringify({role:"etudiant", matricule:e.matricule});
    return {ok:true};
  },
  loginAdmin(id,pwd){
    const a = DB.findAdmin(id);
    if(!a) return {ok:false, msg:"Identifiant introuvable."};
    if(a.password!==pwd) return {ok:false, msg:"Mot de passe incorrect."};
    sessionStorage.session = JSON.stringify({role:"admin", id:a.id});
    return {ok:true};
  },
  current(){try{return JSON.parse(sessionStorage.session)}catch{return null}},
  currentEtudiant(){const s=Auth.current(); return s&&s.role==="etudiant"?DB.findEtudiant(s.matricule):null},
  currentAdmin(){const s=Auth.current(); return s&&s.role==="admin"?DB.findAdmin(s.id):null},
  logout(){sessionStorage.removeItem("session"); location.href = location.pathname.includes("/etudiant/")||location.pathname.includes("/admin/") ? "../index.html" : "index.html"}
};
