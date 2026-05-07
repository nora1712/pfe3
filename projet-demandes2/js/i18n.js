const TRANSLATIONS = {
  fr:{
    "topbar.ministry":"République Algérienne Démocratique et Populaire — Ministère de l'Enseignement Supérieur et de la Recherche Scientifique",
    "nav.home":"Accueil","nav.about":"Présentation","nav.services":"Services","nav.procedure":"Procédure","nav.contact":"Contact","nav.login":"Espace personnel",
    "hero.title":"Plateforme de gestion des demandes administratives",
    "hero.subtitle":"Un service numérique au profit des étudiants de l'Université Mouloud Mammeri de Tizi-Ouzou. Soumettez, suivez et recevez vos documents administratifs en ligne.",
    "hero.cta":"Accéder à mon espace",
    "present.title":"Présentation du service","present.text":"Dans le cadre de la modernisation des services universitaires, l'UMMTO met à disposition de ses étudiants une plateforme dédiée au traitement dématérialisé des demandes administratives.",
    "services.title":"Documents et attestations disponibles",
    "services.s1.t":"Certificat de scolarité","services.s1.d":"Document attestant l'inscription régulière de l'étudiant.",
    "services.s2.t":"Relevé de notes","services.s2.d":"Relevé officiel des notes par semestre.",
    "services.s3.t":"Attestation de réussite","services.s3.d":"Délivrée aux étudiants ayant validé l'année.",
    "services.s4.t":"Diplôme provisoire","services.s4.d":"Attestation provisoire avant délivrance définitive.",
    "services.s5.t":"Attestation d'inscription","services.s5.d":"Justificatif d'inscription.",
    "services.s6.t":"Convention de stage","services.s6.d":"Document officiel encadrant les stages.",
    "proc.title":"Procédure de demande",
    "proc.s1.t":"Authentification","proc.s1.d":"Connectez-vous avec votre matricule du baccalauréat.",
    "proc.s2.t":"Soumission","proc.s2.d":"Sélectionnez le type de document et soumettez.",
    "proc.s3.t":"Traitement","proc.s3.d":"Le service administratif examine la demande.",
    "proc.s4.t":"Téléchargement","proc.s4.d":"Téléchargez le document depuis votre espace.",
    "footer.links":"Liens utiles","footer.lib":"Bibliothèques numériques","footer.contact":"Contact",
    "login.tab1":"Espace Étudiant","login.tab2":"Espace Administrateur",
    "login.etu.title":"Portail Étudiant","login.etu.help":"Identifiant : matricule du baccalauréat — Mot de passe communiqué lors de l'inscription.",
    "login.matricule":"Matricule du baccalauréat","login.password":"Mot de passe","login.connect":"Se connecter",
    "login.etu.note":"La création de compte n'est pas autorisée. Vos identifiants sont générés automatiquement.",
    "login.adm.title":"Portail Administrateur","login.adm.help":"Identifiant et mot de passe fournis par le service informatique.","login.adm.id":"Identifiant administrateur",
    "login.demo.title":"Comptes de démonstration","login.demo.intro":"Pour tester la plateforme :",
    "etu.dash.title":"Tableau de bord","etu.dash.total":"Demandes totales","etu.dash.wait":"En attente","etu.dash.done":"Traitées","etu.dash.refus":"Refusées","etu.dash.recent":"Dernières demandes","etu.dash.new":"Soumettre une nouvelle demande",
    "etu.new.title":"Soumettre une nouvelle demande","etu.new.type":"Type de document","etu.new.sem":"Semestre concerné","etu.new.copies":"Nombre de copies","etu.new.motif":"Motif","etu.new.cert":"Je certifie l'exactitude des informations.","etu.new.submit":"Soumettre","etu.new.ok":"Demande soumise avec succès.",
    "etu.list.title":"Mes demandes","etu.prof.title":"Mon profil","etu.prof.note":"Informations issues du dossier d'inscription.",
    "etu.notif.title":"Notifications",
    "menu.dash":"Tableau de bord","menu.new":"Nouvelle demande","menu.mine":"Mes demandes","menu.notif":"Notifications","menu.profil":"Profil","menu.help":"Aide","menu.logout":"Déconnexion","menu.req":"Demandes","menu.stat":"Statistiques"
  },
  en:{
    "topbar.ministry":"People's Democratic Republic of Algeria — Ministry of Higher Education and Scientific Research",
    "nav.home":"Home","nav.about":"About","nav.services":"Services","nav.procedure":"Procedure","nav.contact":"Contact","nav.login":"My account",
    "hero.title":"Administrative requests management platform",
    "hero.subtitle":"A digital service for students of Mouloud Mammeri University of Tizi-Ouzou. Submit, track and receive your administrative documents online.",
    "hero.cta":"Access my account",
    "present.title":"Service presentation","present.text":"As part of the modernization of university services, UMMTO provides students a dedicated platform for paperless processing of administrative requests.",
    "services.title":"Available documents and certificates",
    "services.s1.t":"Enrollment certificate","services.s1.d":"Document certifying regular enrollment.",
    "services.s2.t":"Transcript","services.s2.d":"Official transcript by semester.",
    "services.s3.t":"Success certificate","services.s3.d":"Issued to students who passed the year.",
    "services.s4.t":"Provisional diploma","services.s4.d":"Provisional certificate before final issuance.",
    "services.s5.t":"Enrollment attestation","services.s5.d":"Enrollment proof.",
    "services.s6.t":"Internship agreement","services.s6.d":"Official internship agreement.",
    "proc.title":"Request procedure",
    "proc.s1.t":"Authentication","proc.s1.d":"Sign in with your baccalaureate ID.",
    "proc.s2.t":"Submission","proc.s2.d":"Choose the document type and submit.",
    "proc.s3.t":"Processing","proc.s3.d":"The administrative service reviews your request.",
    "proc.s4.t":"Download","proc.s4.d":"Download the document from your account.",
    "footer.links":"Useful links","footer.lib":"Digital libraries","footer.contact":"Contact",
    "login.tab1":"Student portal","login.tab2":"Administrator portal",
    "login.etu.title":"Student Portal","login.etu.help":"ID: baccalaureate registration number.",
    "login.matricule":"Baccalaureate ID","login.password":"Password","login.connect":"Sign in",
    "login.etu.note":"Account creation is not allowed. Credentials are generated automatically.",
    "login.adm.title":"Administrator Portal","login.adm.help":"ID and password provided by IT service.","login.adm.id":"Administrator ID",
    "login.demo.title":"Demo accounts","login.demo.intro":"To test the platform:",
    "etu.dash.title":"Dashboard","etu.dash.total":"Total requests","etu.dash.wait":"Pending","etu.dash.done":"Processed","etu.dash.refus":"Rejected","etu.dash.recent":"Recent requests","etu.dash.new":"Submit a new request",
    "etu.new.title":"Submit a new request","etu.new.type":"Document type","etu.new.sem":"Semester","etu.new.copies":"Number of copies","etu.new.motif":"Reason","etu.new.cert":"I certify the accuracy of the information.","etu.new.submit":"Submit","etu.new.ok":"Request submitted.",
    "etu.list.title":"My requests","etu.prof.title":"My profile","etu.prof.note":"Information from enrollment file.",
    "etu.notif.title":"Notifications",
    "menu.dash":"Dashboard","menu.new":"New request","menu.mine":"My requests","menu.notif":"Notifications","menu.profil":"Profile","menu.help":"Help","menu.logout":"Sign out","menu.req":"Requests","menu.stat":"Statistics"
  },
  ar:{
    "topbar.ministry":"الجمهورية الجزائرية الديمقراطية الشعبية — وزارة التعليم العالي والبحث العلمي",
    "nav.home":"الرئيسية","nav.about":"تقديم","nav.services":"الخدمات","nav.procedure":"الإجراء","nav.contact":"اتصل بنا","nav.login":"الفضاء الشخصي",
    "hero.title":"منصة تسيير الطلبات الإدارية",
    "hero.subtitle":"خدمة رقمية لفائدة طلبة جامعة مولود معمري بتيزي وزو. قدّم طلباتك، تابع حالتها واستلم وثائقك إلكترونياً.",
    "hero.cta":"الدخول إلى الفضاء الشخصي",
    "present.title":"تقديم الخدمة","present.text":"في إطار عصرنة الخدمات الجامعية، تضع جامعة مولود معمري تحت تصرف طلبتها منصة مخصصة لمعالجة الطلبات الإدارية إلكترونياً.",
    "services.title":"الوثائق والشهادات المتاحة",
    "services.s1.t":"شهادة مدرسية","services.s1.d":"وثيقة تثبت التسجيل المنتظم للطالب.",
    "services.s2.t":"كشف النقاط","services.s2.d":"كشف رسمي للنقاط حسب السداسي.",
    "services.s3.t":"شهادة النجاح","services.s3.d":"تُسلَّم للطلبة الناجحين في السنة الجامعية.",
    "services.s4.t":"شهادة مؤقتة","services.s4.d":"شهادة مؤقتة في انتظار الشهادة النهائية.",
    "services.s5.t":"شهادة التسجيل","services.s5.d":"إثبات التسجيل.",
    "services.s6.t":"اتفاقية تربص","services.s6.d":"وثيقة رسمية تؤطر التربصات.",
    "proc.title":"إجراء تقديم الطلب",
    "proc.s1.t":"المصادقة","proc.s1.d":"الدخول برقم تسجيل البكالوريا.",
    "proc.s2.t":"التقديم","proc.s2.d":"اختر نوع الوثيقة وقدّم الطلب.",
    "proc.s3.t":"المعالجة","proc.s3.d":"تقوم المصلحة الإدارية بدراسة الطلب.",
    "proc.s4.t":"التحميل","proc.s4.d":"حمّل الوثيقة من فضائك الشخصي.",
    "footer.links":"روابط مفيدة","footer.lib":"المكتبات الرقمية","footer.contact":"اتصل بنا",
    "login.tab1":"فضاء الطالب","login.tab2":"فضاء الإدارة",
    "login.etu.title":"بوابة الطالب","login.etu.help":"المعرّف: رقم تسجيل البكالوريا — كلمة المرور المسلّمة عند التسجيل.",
    "login.matricule":"رقم تسجيل البكالوريا","login.password":"كلمة المرور","login.connect":"تسجيل الدخول",
    "login.etu.note":"إنشاء الحساب غير متاح. المعرّفات تُولَّد تلقائيًا.",
    "login.adm.title":"بوابة الإدارة","login.adm.help":"المعرّف وكلمة المرور تُسلَّم من قبل المصلحة المعلوماتية.","login.adm.id":"معرّف المسؤول",
    "login.demo.title":"حسابات تجريبية","login.demo.intro":"لتجربة المنصة:",
    "etu.dash.title":"لوحة التحكم","etu.dash.total":"مجموع الطلبات","etu.dash.wait":"في الانتظار","etu.dash.done":"مُعالَجة","etu.dash.refus":"مرفوضة","etu.dash.recent":"آخر الطلبات","etu.dash.new":"تقديم طلب جديد",
    "etu.new.title":"تقديم طلب جديد","etu.new.type":"نوع الوثيقة","etu.new.sem":"السداسي","etu.new.copies":"عدد النسخ","etu.new.motif":"السبب","etu.new.cert":"أُصادق على صحة المعلومات.","etu.new.submit":"تقديم","etu.new.ok":"تم تقديم الطلب بنجاح.",
    "etu.list.title":"طلباتي","etu.prof.title":"ملفي الشخصي","etu.prof.note":"معلومات من ملف التسجيل.",
    "etu.notif.title":"الإشعارات",
    "menu.dash":"لوحة التحكم","menu.new":"طلب جديد","menu.mine":"طلباتي","menu.notif":"الإشعارات","menu.profil":"الملف","menu.help":"المساعدة","menu.logout":"خروج","menu.req":"الطلبات","menu.stat":"إحصائيات"
  }
};

const I18n = {
  current(){return localStorage.lang||"fr"},
  set(lang){
    localStorage.lang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang==="ar"?"rtl":"ltr";
    document.querySelectorAll("[data-i18n]").forEach(el=>{
      const k = el.dataset.i18n; const v = TRANSLATIONS[lang][k];
      if(v) el.textContent = v;
    });
    document.querySelectorAll(".lang-switch button").forEach(b=>b.classList.toggle("active", b.dataset.lang===lang));
  },
  t(k){return TRANSLATIONS[I18n.current()][k]||k}
};
