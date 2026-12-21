(function () {
  "use strict";

  const STORAGE_KEY = "lalalajob_local_state_v1";

  const ROLE_LABELS = {
    CHERCHEUR: "Chercheur d'emploi",
    EMPLOYEUR_GRATUIT: "Employeur gratuit",
    EMPLOYEUR_PREMIUM: "Employeur Premium",
    PARTENAIRE: "Partenaire",
    ADMIN: "Propriétaire / Admin"
  };

  const CATEGORIES = [
    "Toutes catégories",
    "Commerce et vente",
    "Restauration et hôtellerie",
    "Livraison et transport",
    "Bâtiment et artisanat",
    "Ménage et services à domicile",
    "Couture et mode",
    "Coiffure et esthétique",
    "Mécanique et maintenance",
    "Agriculture et élevage",
    "Informatique et numérique",
    "Secrétariat et accueil",
    "Santé et pharmacie",
    "Sécurité et gardiennage",
    "Enseignement et formation",
    "Industrie et manutention"
  ];

  const COUNTRIES = [
    { code: "CM", name: "Cameroun", cities: ["Douala", "Yaoundé", "Bafoussam", "Garoua", "Bamenda", "Kribi", "Limbe"] },
    { code: "CI", name: "Côte d'Ivoire", cities: ["Abidjan", "Bouaké", "Yamoussoukro", "San-Pédro"] },
    { code: "SN", name: "Sénégal", cities: ["Dakar", "Thiès", "Saint-Louis", "Touba"] },
    { code: "BJ", name: "Bénin", cities: ["Cotonou", "Porto-Novo", "Parakou"] },
    { code: "TG", name: "Togo", cities: ["Lomé", "Kara", "Sokodé"] },
    { code: "GA", name: "Gabon", cities: ["Libreville", "Port-Gentil", "Franceville"] },
    { code: "CD", name: "RD Congo", cities: ["Kinshasa", "Lubumbashi", "Goma"] },
    { code: "ML", name: "Mali", cities: ["Bamako", "Sikasso", "Mopti"] },
    { code: "BF", name: "Burkina Faso", cities: ["Ouagadougou", "Bobo-Dioulasso"] },
    { code: "GN", name: "Guinée", cities: ["Conakry", "Kankan", "Kindia"] }
  ];

  function createInitialState() {
    const now = Date.now();
    const oneYear = 365 * 24 * 60 * 60 * 1000;
    return {
      settings: {
        subscriptionPriceFcfa: 1800,
        subscriptionDurationMonths: 12,
        referralRewardFcfa: 7000,
        referralThreshold: 20,
        welcomeMessage:
          "Bienvenue dans LA LA LA JOB ! ❤️ Félicitations pour ton inscription ! Nous sommes heureux de t'accueillir dans notre communauté. Ton talent a de la valeur et ton avenir mérite des opportunités. Continue d'avancer, crois en tes capacités et donne le meilleur de toi-même. Tu as ta place parmi nous !",
        premiumPrompt:
          "Cette fonctionnalité est réservée aux comptes Premium. Passez au compte Employeur Premium pour seulement 1 800 FCFA / an.",
        depositNumber1: "690779653",
        depositNumber2: "651839711",
        publicAppUrl: ""
      },
      deposits: [],
      users: [
        {
          id: "u-owner-zeh",
          username: "zeh",
          fullName: "Zeh (Propriétaire Démo)",
          email: "zeh@lalalajob.local",
          phone: "+237 690 00 00 01",
          password: "zeh123",
          role: "ADMIN",
          isOwner: true,
          verifiedRecruiter: true,
          suspended: false,
          underInvestigation: false,
          country: "Cameroun",
          city: "Douala",
          quartier: "Bonapriso",
          companyName: "LA LA LA JOB Afrique",
          companyDesc: "Plateforme emploi, recrutement, commerce et opportunités.",
          skills: "Direction, Recrutement, Commerce",
          diplomas: "Direction générale",
          experiences: "Fondateur LA LA LA JOB",
          bio: "Compte démonstration principal avec accès complet.",
          photoData: "",
          referralCode: "ZEH-OWNER",
          subscriptionActive: true,
          subscriptionExpiry: now + oneYear * 10
        },
        {
          id: "u-seeker-amina",
          username: "amina",
          fullName: "Amina Diallo",
          email: "amina@lalalajob.demo",
          phone: "+237 677 12 34 56",
          password: "demo123",
          role: "CHERCHEUR",
          isOwner: false,
          verifiedRecruiter: false,
          suspended: false,
          underInvestigation: false,
          country: "Cameroun",
          city: "Douala",
          quartier: "Akwa",
          companyName: "",
          companyDesc: "",
          skills: "Vente en boutique, Accueil client, Caisse, Gestion de stock",
          diplomas: "",
          experiences: "2 ans vendeuse polyvalente au marché Mboppi",
          bio: "Sérieuse, ponctuelle et disponible immédiatement même sans diplôme exigé.",
          photoData: "",
          referralCode: "",
          subscriptionActive: true,
          subscriptionExpiry: now + oneYear
        },
        {
          id: "u-emp-free",
          username: "boutique",
          fullName: "Jean-Marc Ngono",
          email: "boutique@lalalajob.demo",
          phone: "+237 699 45 67 89",
          password: "demo123",
          role: "EMPLOYEUR_GRATUIT",
          isOwner: false,
          verifiedRecruiter: true,
          suspended: false,
          underInvestigation: false,
          country: "Cameroun",
          city: "Douala",
          quartier: "Makepe",
          companyName: "Établissements Horizon Makepe",
          companyDesc: "Commerce général, alimentation et services de proximité.",
          skills: "Recrutement local, Commerce",
          diplomas: "",
          experiences: "6 ans dans la distribution",
          bio: "Recruteur actif à Douala Makepe.",
          photoData: "",
          referralCode: "",
          subscriptionActive: true,
          subscriptionExpiry: now + oneYear
        },
        {
          id: "u-emp-premium",
          username: "premium",
          fullName: "Clarisse Tchinda",
          email: "premium@lalalajob.demo",
          phone: "+237 655 22 33 44",
          password: "demo123",
          role: "EMPLOYEUR_PREMIUM",
          isOwner: false,
          verifiedRecruiter: true,
          suspended: false,
          underInvestigation: false,
          country: "Cameroun",
          city: "Yaoundé",
          quartier: "Bastos",
          companyName: "Savane Logistics & Services",
          companyDesc: "Livraison urbaine, restauration et services aux entreprises.",
          skills: "Logistique, Management",
          diplomas: "Licence Logistique",
          experiences: "8 ans en logistique urbaine",
          bio: "Entreprise vérifiée recrutant régulièrement avec ou sans diplôme.",
          photoData: "",
          referralCode: "",
          subscriptionActive: true,
          subscriptionExpiry: now + oneYear
        },
        {
          id: "u-partner-samuel",
          username: "partenaire",
          fullName: "Samuel Kouam",
          email: "partenaire@lalalajob.demo",
          phone: "+237 680 11 22 33",
          password: "demo123",
          role: "PARTENAIRE",
          isOwner: false,
          verifiedRecruiter: true,
          suspended: false,
          underInvestigation: false,
          country: "Cameroun",
          city: "Yaoundé",
          quartier: "Melen",
          companyName: "Kouam Négoce & Partenariat",
          companyDesc: "Vente de produits agroalimentaires, téléphonie et équipements.",
          skills: "Parrainage, Distribution, Vente",
          diplomas: "",
          experiences: "4 ans réseau commercial Afrique Centrale",
          bio: "Partenaire officiel LA LA LA JOB — produits publiés gratuitement.",
          photoData: "",
          referralCode: "SAMUEL26",
          subscriptionActive: true,
          subscriptionExpiry: now + oneYear
        }
      ],
      jobs: [
        {
          id: "job-1",
          recruiterId: "u-emp-free",
          recruiterName: "Établissements Horizon Makepe",
          recruiterVerified: true,
          title: "Vendeur / Vendeuse polyvalent(e) en boutique",
          companyName: "Établissements Horizon Makepe",
          description: "Accueil des clients, conseil sur les articles et encaissement. Formation assurée dès le premier jour.",
          positionsCount: 2,
          salaryFcfa: 80000,
          remuneration: "80 000 FCFA / mois",
          workDuration: "Indéterminée",
          schedule: "Temps plein",
          contractType: "CDI",
          conditions: "Ponctualité, honnêteté et bonne présentation",
          category: "Commerce et vente",
          country: "Cameroun",
          city: "Douala",
          quartier: "Makepe",
          isUrgent: true,
          noDiplomaRequired: true,
          noExperienceRequired: true,
          status: "PUBLIEE",
          createdAt: now - 3600 * 1000 * 12
        },
        {
          id: "job-2",
          recruiterId: "u-emp-premium",
          recruiterName: "Savane Logistics & Services",
          recruiterVerified: true,
          title: "Livreur moto urbain (moto fournie)",
          companyName: "Savane Logistics & Services",
          description: "Livraison de colis et repas dans les quartiers de Yaoundé. Moto et carburant pris en charge.",
          positionsCount: 4,
          salaryFcfa: 95000,
          remuneration: "95 000 FCFA / mois + primes",
          workDuration: "12 mois renouvelable",
          schedule: "Temps plein",
          contractType: "CDD",
          conditions: "Permis A ou maîtrise de la conduite, bonne connaissance de Yaoundé",
          category: "Livraison et transport",
          country: "Cameroun",
          city: "Yaoundé",
          quartier: "Bastos",
          isUrgent: true,
          noDiplomaRequired: true,
          noExperienceRequired: false,
          status: "PUBLIEE",
          createdAt: now - 3600 * 1000 * 24
        },
        {
          id: "job-3",
          recruiterId: "u-partner-samuel",
          recruiterName: "Kouam Négoce & Partenariat",
          recruiterVerified: true,
          title: "Aide-cuisinier(ère) et service en salle",
          companyName: "Saveurs du Melen",
          description: "Préparation des plats locaux, dressage et service en salle. Repas de service offert.",
          positionsCount: 3,
          salaryFcfa: 65000,
          remuneration: "65 000 FCFA / mois",
          workDuration: "6 mois",
          schedule: "Temps partiel",
          contractType: "Journalier / CDD",
          conditions: "Propreté irréprochable, aucun diplôme exigé",
          category: "Restauration et hôtellerie",
          country: "Cameroun",
          city: "Yaoundé",
          quartier: "Melen",
          isUrgent: false,
          noDiplomaRequired: true,
          noExperienceRequired: true,
          status: "PUBLIEE",
          createdAt: now - 3600 * 1000 * 48
        },
        {
          id: "job-4",
          recruiterId: "u-emp-premium",
          recruiterName: "Savane Logistics & Services",
          recruiterVerified: true,
          title: "Assistant(e) administratif(ve) & accueil",
          companyName: "Savane Logistics & Services",
          description: "Gestion des appels, suivi des plannings de livraison et accueil des partenaires.",
          positionsCount: 1,
          salaryFcfa: 130000,
          remuneration: "130 000 FCFA / mois",
          workDuration: "Indéterminée",
          schedule: "Temps plein",
          contractType: "CDI",
          conditions: "Maîtrise du français et sens de l'organisation",
          category: "Secrétariat et accueil",
          country: "Côte d'Ivoire",
          city: "Abidjan",
          quartier: "Plateau",
          isUrgent: false,
          noDiplomaRequired: false,
          noExperienceRequired: false,
          status: "PUBLIEE",
          createdAt: now - 3600 * 1000 * 60
        }
      ],
      applications: [
        {
          id: "app-1",
          jobId: "job-1",
          jobTitle: "Vendeur / Vendeuse polyvalent(e) en boutique",
          recruiterId: "u-emp-free",
          candidateId: "u-seeker-amina",
          candidateName: "Amina Diallo",
          message: "Bonjour, j'ai 2 ans d'expérience en vente à Douala et je suis disponible dès aujourd'hui.",
          status: "PRESELECTIONNE",
          employerNote: "Profil très intéressant, entretien prévu demain à 10h.",
          createdAt: now - 3600 * 1000 * 8
        }
      ],
      products: [
        {
          id: "prod-1",
          partnerId: "u-partner-samuel",
          partnerName: "Samuel Kouam",
          title: "Sac de riz parfumé 50 kg (qualité supérieure)",
          description: "Livraison rapide sur Yaoundé et Douala pour ménages, restaurants et boutiques.",
          priceFcfa: 24500,
          country: "Cameroun",
          city: "Yaoundé",
          quartier: "Melen",
          photoData: "",
          status: "PUBLIE",
          createdAt: now - 3600 * 1000 * 15
        },
        {
          id: "prod-2",
          partnerId: "u-partner-samuel",
          partnerName: "Samuel Kouam",
          title: "Kit couture complet pour débutant (ciseaux, mètres, fils, bobines)",
          description: "Tout le matériel de démarrage pour ateliers de couture et apprentis.",
          priceFcfa: 12000,
          country: "Cameroun",
          city: "Douala",
          quartier: "Ndokoti",
          photoData: "",
          status: "PUBLIE",
          createdAt: now - 3600 * 1000 * 30
        }
      ],
      referrals: [
        { id: "ref-1", partnerId: "u-partner-samuel", referredName: "Moussa B.", city: "Douala", validated: true, fraudFlagged: false, createdAt: now - 86400000 * 12 },
        { id: "ref-2", partnerId: "u-partner-samuel", referredName: "Nadine T.", city: "Yaoundé", validated: true, fraudFlagged: false, createdAt: now - 86400000 * 10 },
        { id: "ref-3", partnerId: "u-partner-samuel", referredName: "Brice K.", city: "Bafoussam", validated: true, fraudFlagged: false, createdAt: now - 86400000 * 7 }
      ],
      commissions: [
        {
          id: "comm-1",
          partnerId: "u-partner-samuel",
          partnerName: "Samuel Kouam",
          trancheLabel: "Tranche démo #1 (20 abonnements validés)",
          amountFcfa: 7000,
          status: "ELIGIBLE",
          createdAt: now - 86400000 * 5
        }
      ],
      messages: [
        {
          id: "msg-1",
          senderId: "u-emp-free",
          recipientId: "u-seeker-amina",
          body: "Bonjour Amina, votre candidature pour le poste de vendeuse à Makepe nous intéresse. Êtes-vous disponible demain matin ?",
          isRead: false,
          reported: false,
          createdAt: now - 3600 * 1000 * 3
        }
      ],
      blockedPairs: [],
      reviews: [
        {
          id: "rev-1",
          targetUserId: "u-emp-free",
          authorName: "Amina Diallo",
          rating: 5,
          comment: "Réponse rapide et accueil très professionnel.",
          createdAt: now - 86400000 * 2
        }
      ],
      complaints: [],
      notifications: [
        {
          id: "notif-1",
          userId: "ALL",
          title: "Bienvenue sur LA LA LA JOB",
          body: "Version locale active : explorez les offres sans diplôme exigé, les annonces gratuites et la vitrine Produits.",
          isRead: false,
          createdAt: now - 3600 * 1000 * 4
        }
      ],
      recoveryCodes: {}
    };
  }

  let memoryStorageValue = null;

  function safeReadStorage() {
    try {
      if (window.localStorage) {
        return window.localStorage.getItem(STORAGE_KEY);
      }
    } catch (_) {}
    return memoryStorageValue;
  }

  function safeWriteStorage(val) {
    memoryStorageValue = val;
    try {
      if (window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, val);
      }
    } catch (_) {}
  }

  function loadState() {
    const fallback = createInitialState();
    try {
      const raw = safeReadStorage();
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.users) && parsed.settings) {
          if (typeof parsed.settings.publicAppUrl !== "string") {
            parsed.settings.publicAppUrl = "";
          }
          if (!parsed.settings.depositNumber1) {
            parsed.settings.depositNumber1 = "690779653";
          }
          if (!parsed.settings.depositNumber2) {
            parsed.settings.depositNumber2 = "651839711";
          }
          if (!Array.isArray(parsed.deposits)) {
            parsed.deposits = [];
          }
          const hasZeh = parsed.users.some((u) => u && u.username && u.username.toLowerCase() === "zeh");
          if (!hasZeh) {
            parsed.users.unshift(fallback.users[0]);
          } else {
            const zehUser = parsed.users.find((u) => u && u.username && u.username.toLowerCase() === "zeh");
            if (zehUser) zehUser.suspended = false;
          }
          return parsed;
        }
      }
    } catch (_) {}
    return fallback;
  }

  function detectInitialRefCode() {
    try {
      if (window.location && window.location.search && typeof URLSearchParams === "function") {
        const params = new URLSearchParams(window.location.search);
        const ref = (params.get("ref") || "").trim().toUpperCase();
        return ref.replace(/[^A-Z0-9_-]/g, "");
      }
    } catch (_) {}
    return "";
  }

  let initialRefCode = detectInitialRefCode();
  let state = loadState();
  let currentUserId = null;
  let zehPreviewRole = null; // allows zeh demo account to preview any space cleanly
  let currentTab = "admin";
  let authMode = initialRefCode ? "register" : "login"; // login | register | recovery
  let selectedChatPartnerId = null;
  let editingJobId = null;
  let jobFilters = {
    query: "",
    country: "Tous",
    city: "",
    quartier: "",
    category: "Toutes catégories",
    minSalary: "",
    urgentOnly: false,
    noDiplomaOnly: false,
    noExperienceOnly: false,
    schedule: "Tous"
  };
  let commerceQuery = "";
  let commerceCity = "";

  function saveState() {
    try {
      safeWriteStorage(JSON.stringify(state));
    } catch (_) {}
  }

  function uid(prefix) {
    return prefix + "-" + Math.random().toString(36).slice(2, 9) + "-" + Date.now().toString(36);
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatFcfa(n) {
    const val = Number(n || 0);
    return val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " FCFA";
  }

  function formatDate(ts) {
    try {
      return new Date(ts).toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" });
    } catch (_) {
      return "";
    }
  }

  function getLoggedUser() {
    return state.users.find((u) => u.id === currentUserId) || null;
  }

  function getActiveUser() {
    const user = getLoggedUser();
    if (!user) return null;
    if (user.username === "zeh" && zehPreviewRole && zehPreviewRole !== user.role) {
      return Object.assign({}, user, { role: zehPreviewRole, _isPreview: true });
    }
    return user;
  }

  function getTabsForRole(role) {
    switch (role) {
      case "CHERCHEUR":
        return [
          { id: "jobs", label: "Offres", icon: "briefcase" },
          { id: "applications", label: "Suivi", icon: "clipboard" },
          { id: "messages", label: "Messages", icon: "chat" },
          { id: "commerce", label: "Produits", icon: "store" },
          { id: "profile", label: "Profil", icon: "user" }
        ];
      case "EMPLOYEUR_GRATUIT":
      case "EMPLOYEUR_PREMIUM":
        return [
          { id: "recruiter_jobs", label: "Annonces", icon: "briefcase" },
          { id: "recruiter_applicants", label: "Candidats", icon: "users" },
          { id: "messages", label: "Messages", icon: "chat" },
          { id: "commerce", label: "Produits", icon: "store" },
          { id: "profile", label: "Profil", icon: "user" }
        ];
      case "PARTENAIRE":
        return [
          { id: "partner", label: "Partenaire", icon: "star" },
          { id: "recruiter_jobs", label: "Annonces", icon: "briefcase" },
          { id: "messages", label: "Messages", icon: "chat" },
          { id: "commerce", label: "Produits", icon: "store" },
          { id: "profile", label: "Profil", icon: "user" }
        ];
      case "ADMIN":
      default:
        return [
          { id: "admin", label: "Admin", icon: "shield" },
          { id: "jobs", label: "Offres", icon: "briefcase" },
          { id: "commerce", label: "Produits", icon: "store" },
          { id: "messages", label: "Messages", icon: "chat" },
          { id: "profile", label: "Profil", icon: "user" }
        ];
    }
  }

  function svgIcon(name) {
    const map = {
      briefcase: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>',
      clipboard: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/></svg>',
      users: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
      chat: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
      store: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l1-5h16l1 5"/><path d="M3 9v11a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V9"/><path d="M9 21V13h6v8"/></svg>',
      user: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
      star: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
      shield: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
    };
    return map[name] || "";
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 3200);
  }

  function openModal(html) {
    const overlay = document.getElementById("modal-overlay");
    const card = document.getElementById("modal-card");
    card.innerHTML = html;
    overlay.classList.remove("hidden");
  }

  function closeModal() {
    document.getElementById("modal-overlay").classList.add("hidden");
    document.getElementById("modal-card").innerHTML = "";
  }

  document.getElementById("modal-overlay").addEventListener("click", (e) => {
    if (e.target.id === "modal-overlay") closeModal();
  });

  function isSocialInAppBrowser() {
    try {
      const ua = (navigator && navigator.userAgent) ? navigator.userAgent : "";
      return /FBAN|FBAV|FB_IAB|Instagram|WhatsApp|BytedanceWebview|TikTok|musical_ly/i.test(ua);
    } catch (_) {
      return false;
    }
  }

  function normalizePublicUrl(raw) {
    const trimmed = String(raw || "").trim();
    if (!trimmed) return "";
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(trimmed)) return "https://" + trimmed;
    return "";
  }

  function getEffectiveShareUrl(refCode) {
    let base = normalizePublicUrl(state.settings.publicAppUrl);
    try {
      if (
        !base &&
        window.location &&
        /^https?:$/i.test(window.location.protocol || "") &&
        window.location.hostname &&
        window.location.hostname !== "lalalajob.local"
      ) {
        base = window.location.origin + window.location.pathname;
      }
    } catch (_) {}
    if (!base) return "";
    const code = String(refCode || "").trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "");
    if (!code) return base;
    const sep = base.indexOf("?") === -1 ? "?" : "&";
    return `${base}${sep}ref=${encodeURIComponent(code)}`;
  }

  function copyTextSafe(text, notice) {
    if (window.AndroidBridge && typeof window.AndroidBridge.copyToClipboard === "function") {
      window.AndroidBridge.copyToClipboard(text);
    } else if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast(notice || "Lien copié !");
  }

  function buildShareMessage(refCode) {
    const url = getEffectiveShareUrl(refCode);
    const codePart = refCode ? ` avec mon code partenaire ${refCode}` : "";
    return {
      url,
      text:
        `Rejoins LA LA LA JOB${codePart} ! L'emploi, le recrutement, le commerce et les opportunités à portée de tous (ouvert à tous sans limite sur WhatsApp, TikTok, YouTube, Facebook et Google Chrome).` +
        (url ? `\n${url}` : "")
    };
  }

  function shareToChannel(platform, refCode) {
    const payload = buildShareMessage(refCode);
    const title = "LA LA LA JOB — Emploi & Opportunités";

    if (window.AndroidBridge && typeof window.AndroidBridge.shareToPlatform === "function") {
      window.AndroidBridge.shareToPlatform(platform, title, payload.text, payload.url);
      if (platform === "tiktok") {
        showToast("Texte et lien copiés ! Collez-les dans votre bio ou vidéo TikTok.");
      } else if (platform === "youtube") {
        showToast("Texte et lien copiés ! Collez-les dans votre description YouTube ou Short.");
      } else if (platform === "chrome" && !payload.url) {
        showToast("Export du fichier HTML prêt à ouvrir dans Google Chrome.");
      }
      return;
    }

    if (platform === "chrome") {
      if (payload.url) {
        try {
          window.open(payload.url, "_blank", "noopener");
        } catch (_) {}
      } else {
        copyTextSafe(window.location ? window.location.href : payload.text, "Lien copié ! Ouvrez-le dans Google Chrome.");
      }
      return;
    }

    if (platform === "whatsapp") {
      const waUrl = "https://wa.me/?text=" + encodeURIComponent(payload.text);
      try {
        window.open(waUrl, "_blank", "noopener");
      } catch (_) {}
      showToast("Ouverture de WhatsApp...");
      return;
    }

    if (platform === "facebook") {
      if (payload.url) {
        const fbUrl =
          "https://www.facebook.com/sharer/sharer.php?u=" +
          encodeURIComponent(payload.url) +
          "&quote=" +
          encodeURIComponent(payload.text);
        try {
          window.open(fbUrl, "_blank", "noopener");
        } catch (_) {}
      } else if (navigator.share) {
        navigator.share({ title, text: payload.text }).catch(() => {});
      } else {
        copyTextSafe(payload.text, "Message copié ! Collez-le sur Facebook.");
      }
      return;
    }

    if (platform === "tiktok") {
      copyTextSafe(payload.text, "Lien et texte copiés pour votre bio ou vidéo TikTok !");
      return;
    }

    if (platform === "youtube") {
      copyTextSafe(payload.text, "Lien et texte copiés pour votre description YouTube ou Short !");
      return;
    }

    if (navigator.share) {
      navigator.share({ title, text: payload.text, url: payload.url || undefined }).catch(() => {});
    } else {
      copyTextSafe(payload.text, "Message de partage copié !");
    }
  }

  function downloadOrShareStandaloneHtml() {
    if (window.AndroidBridge && typeof window.AndroidBridge.shareStandaloneHtml === "function") {
      window.AndroidBridge.shareStandaloneHtml();
      showToast("Préparation du fichier LA_LA_LA_JOB.html pour Chrome / WhatsApp...");
      return;
    }
    copyTextSafe(
      getEffectiveShareUrl("") || (window.location ? window.location.href : ""),
      "Ouvrez cette page directement dans Google Chrome pour l'utiliser sans limite."
    );
  }

  function updateInAppBrowserBar() {
    const bar = document.getElementById("inapp-browser-bar");
    if (!bar) return;
    if (isSocialInAppBrowser()) {
      bar.classList.remove("hidden");
      bar.innerHTML = `
        <span>Ouvert depuis une application sociale — accès complet illimité.</span>
        <button id="btn-inapp-chrome" class="btn btn-gold" style="min-height:40px;padding:6px 10px;font-size:12px;" type="button">Ouvrir Chrome</button>
      `;
      const btn = document.getElementById("btn-inapp-chrome");
      if (btn) btn.onclick = () => shareToChannel("chrome", "");
    } else {
      bar.classList.add("hidden");
      bar.innerHTML = "";
    }
  }

  function openShareHubModal(refCode) {
    const cleanRef = String(refCode || "").trim().toUpperCase();
    const shareUrl = getEffectiveShareUrl(cleanRef);
    const active = getActiveUser();
    const canEditPublicUrl = !active || active.role === "ADMIN" || !shareUrl;

    openModal(`
      <h3 style="margin-top:0;color:var(--gold-400);">Ouvrir &amp; Partager partout (Illimité)</h3>
      <p class="muted" style="margin-top:0;">Partagez LA LA LA JOB sans aucune limite de personnes sur <strong>WhatsApp</strong>, <strong>TikTok</strong>, <strong>YouTube</strong>, <strong>Facebook</strong> et <strong>Google Chrome</strong>.</p>
      ${cleanRef ? `<div class="tag tag-gold" style="margin-bottom:8px;">Code parrainage inclus : ${esc(cleanRef)}</div>` : ""}

      <div class="share-grid">
        <button id="share-btn-whatsapp" class="btn-platform btn-whatsapp" type="button">WhatsApp</button>
        <button id="share-btn-facebook" class="btn-platform btn-facebook" type="button">Facebook</button>
        <button id="share-btn-tiktok" class="btn-platform btn-tiktok" type="button">TikTok</button>
        <button id="share-btn-youtube" class="btn-platform btn-youtube" type="button">YouTube</button>
        <button id="share-btn-chrome" class="btn-platform btn-chrome btn-platform-wide" type="button">Ouvrir dans Google Chrome</button>
      </div>

      <div class="btn-row">
        <button id="share-btn-all" class="btn btn-primary" type="button">Partager (Toutes applis)</button>
        <button id="share-btn-copy" class="btn btn-outline" type="button">Copier le lien</button>
        <button id="share-btn-html" class="btn btn-gold" type="button">Envoyer le fichier HTML</button>
      </div>

      <div class="card" style="margin-top:12px;padding:12px;">
        <div class="muted" style="font-size:12px;margin-bottom:6px;">
          ${shareUrl
            ? `Lien public actif : <strong style="color:var(--gold-400);word-break:break-all;">${esc(shareUrl)}</strong>`
            : "Partage direct sans limite : utilisez <strong>WhatsApp</strong>, <strong>Partager (Toutes applis)</strong> ou <strong>Envoyer le fichier HTML</strong>. Pour un lien public cliquable sur TikTok, YouTube et Facebook hors lien privé Google, saisissez votre propre adresse web ci-dessous ou partagez le fichier APK."}
        </div>
        ${canEditPublicUrl ? `
          <div class="field" style="margin-bottom:8px;">
            <label for="share-public-url-input">Lien web public (optionnel)</label>
            <input id="share-public-url-input" class="input" type="url" placeholder="https://votre-domaine.com" value="${esc(state.settings.publicAppUrl || "")}" />
          </div>
          <button id="share-save-url-btn" class="btn btn-navy btn-block" style="min-height:44px;" type="button">Enregistrer ce lien public</button>
        ` : ""}
      </div>

      <button id="share-close-btn" class="btn btn-outline btn-block" style="margin-top:10px;" type="button">Fermer</button>
    `);

    document.getElementById("share-btn-chrome").onclick = () => shareToChannel("chrome", cleanRef);
    document.getElementById("share-btn-whatsapp").onclick = () => shareToChannel("whatsapp", cleanRef);
    document.getElementById("share-btn-facebook").onclick = () => shareToChannel("facebook", cleanRef);
    document.getElementById("share-btn-tiktok").onclick = () => shareToChannel("tiktok", cleanRef);
    document.getElementById("share-btn-youtube").onclick = () => shareToChannel("youtube", cleanRef);
    document.getElementById("share-btn-all").onclick = () => shareToChannel("all", cleanRef);
    document.getElementById("share-btn-copy").onclick = () => {
      const payload = buildShareMessage(cleanRef);
      copyTextSafe(payload.url || payload.text, payload.url ? "Lien copié : " + payload.url : "Message copié !");
    };
    document.getElementById("share-btn-html").onclick = downloadOrShareStandaloneHtml;
    const saveUrlBtn = document.getElementById("share-save-url-btn");
    if (saveUrlBtn) {
      saveUrlBtn.onclick = () => {
        const raw = document.getElementById("share-public-url-input").value.trim();
        const normalized = raw ? normalizePublicUrl(raw) : "";
        if (raw && !normalized) {
          showToast("Adresse invalide. Exemple : https://mon-site.com");
          return;
        }
        state.settings.publicAppUrl = normalized;
        saveState();
        showToast(normalized ? "Lien public enregistré !" : "Lien public effacé.");
        openShareHubModal(cleanRef);
      };
    }
    document.getElementById("share-close-btn").onclick = closeModal;
  }

  function getDepositNumbers() {
    return [
      String(state.settings.depositNumber1 || "690779653").trim(),
      String(state.settings.depositNumber2 || "651839711").trim()
    ].filter(Boolean);
  }

  function renderDepositNumbersHtml() {
    const nums = getDepositNumbers();
    return `
      <div class="deposit-num-grid">
        ${nums.map((num, idx) => `
          <div class="deposit-num-card">
            <div class="deposit-num-label">Numéro de dépôt ${idx + 1}</div>
            <div class="deposit-num-value">${esc(num)}</div>
            <button class="btn btn-outline" style="min-height:44px;padding:6px 10px;font-size:12px;" data-copy-deposit="${esc(num)}" type="button">Copier ${esc(num)}</button>
          </div>
        `).join("")}
      </div>
    `;
  }

  function bindCopyDepositButtons(rootEl) {
    const scope = rootEl || document;
    scope.querySelectorAll("[data-copy-deposit]").forEach((btn) => {
      btn.onclick = () => {
        const num = btn.getAttribute("data-copy-deposit") || "";
        copyTextSafe(num, "Numéro de dépôt copié : " + num);
      };
    });
  }

  function openDepositModal(active, initialPlanRole) {
    const user = active || getActiveUser();
    const realUser = getLoggedUser();
    const price = Number(state.settings.subscriptionPriceFcfa || 1800);
    const months = Number(state.settings.subscriptionDurationMonths || 12);
    const nums = getDepositNumbers();
    const defaultPlan =
      initialPlanRole && initialPlanRole !== "EMPLOYEUR_GRATUIT" && initialPlanRole !== "ADMIN"
        ? initialPlanRole
        : user && (user.role === "CHERCHEUR" || user.role === "PARTENAIRE" || user.role === "EMPLOYEUR_PREMIUM")
        ? user.role
        : "EMPLOYEUR_PREMIUM";
    const myDeposits = realUser
      ? (state.deposits || []).filter((d) => d.userId === realUser.id)
      : [];

    openModal(`
      <h3 style="margin-top:0;color:var(--gold-400);">Paiement / Dépôt officiel</h3>
      <p class="muted" style="margin-top:0;">Effectuez votre dépôt vers l'un des deux numéros officiels du propriétaire puis envoyez la référence pour validation manuelle.</p>

      ${renderDepositNumbersHtml()}

      <div class="card card-navy" style="padding:12px;margin:10px 0;">
        <strong style="color:var(--gold-400);font-size:13px;">Conditions par catégorie :</strong>
        <ul class="deposit-rule-list">
          <li><strong>Employeur gratuit</strong> : <strong>0 FCFA — Aucun dépôt requis</strong> (publication et gestion des annonces gratuites).</li>
          <li><strong>Employeur Premium (payant)</strong> : <strong>${esc(formatFcfa(price))} / ${months} mois</strong> (débloque candidatures, achats Produits et messagerie partenaires).</li>
          <li><strong>Chercheur d'emploi</strong> : <strong>${esc(formatFcfa(price))} / ${months} mois</strong> (activation / renouvellement).</li>
          <li><strong>Partenaire</strong> : <strong>${esc(formatFcfa(price))} / ${months} mois</strong> (espace partenaire &amp; parrainage).</li>
          <li><strong>Propriétaire</strong> : <strong>Gratuit à vie</strong>.</li>
        </ul>
      </div>

      ${realUser && realUser.role !== "ADMIN" ? `
        <form id="deposit-form" class="card" style="padding:12px;margin:10px 0;">
          <h4 style="margin:0 0 8px;color:var(--gold-400);">Envoyer ma preuve / référence de dépôt</h4>
          <div class="field">
            <label for="dep-plan">Catégorie à activer</label>
            <select id="dep-plan" class="select">
              <option value="CHERCHEUR" ${defaultPlan === "CHERCHEUR" ? "selected" : ""}>Chercheur d'emploi (${esc(formatFcfa(price))} / ${months} mois)</option>
              <option value="EMPLOYEUR_PREMIUM" ${defaultPlan === "EMPLOYEUR_PREMIUM" ? "selected" : ""}>Employeur Premium payant (${esc(formatFcfa(price))} / ${months} mois)</option>
              <option value="PARTENAIRE" ${defaultPlan === "PARTENAIRE" ? "selected" : ""}>Partenaire (${esc(formatFcfa(price))} / ${months} mois)</option>
            </select>
          </div>
          <div class="field">
            <label for="dep-target">Numéro de dépôt utilisé</label>
            <select id="dep-target" class="select">
              ${nums.map((n) => `<option value="${esc(n)}">${esc(n)}</option>`).join("")}
            </select>
          </div>
          <div class="form-grid-2">
            <div class="field">
              <label for="dep-sender">Votre numéro d'envoi</label>
              <input id="dep-sender" class="input" type="tel" value="${esc(realUser.phone || "")}" placeholder="Ex : 690000000" />
            </div>
            <div class="field">
              <label for="dep-ref">Référence de transaction</label>
              <input id="dep-ref" class="input" type="text" placeholder="Ex : TXN-123456" />
            </div>
          </div>
          <div class="field">
            <label for="dep-note">Précision (optionnel)</label>
            <input id="dep-note" class="input" type="text" placeholder="Ex : Dépôt effectué aujourd'hui" />
          </div>
          <p class="muted" style="font-size:11.5px;margin:0 0 8px;">Aucun paiement n'est validé automatiquement : le propriétaire vérifie votre dépôt puis active votre compte.</p>
          <button id="btn-submit-deposit" class="btn btn-gold btn-block" type="submit">Envoyer ma demande de validation</button>
        </form>
      ` : ""}

      ${myDeposits.length > 0 ? `
        <div class="card" style="padding:12px;margin:10px 0;">
          <h4 style="margin:0 0 6px;color:var(--gold-400);">Mes dépôts récents</h4>
          ${myDeposits.slice(0, 5).map((d) => `
            <div style="padding:6px 0;border-bottom:1px solid var(--border);font-size:12.5px;">
              <div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                <strong>${esc(ROLE_LABELS[d.targetRole] || d.targetRole)} • ${esc(formatFcfa(d.amountFcfa))}</strong>
                <span class="tag ${d.status === "VALIDE" ? "tag-green" : d.status === "REFUSE" ? "tag-red" : "tag-orange"}">${d.status === "VALIDE" ? "VALIDÉ" : d.status === "REFUSE" ? "REFUSÉ" : "EN ATTENTE"}</span>
              </div>
              <div class="muted">Vers ${esc(d.depositNumber)} • Réf : ${esc(d.reference)} • ${formatDate(d.createdAt)}</div>
            </div>
          `).join("")}
        </div>
      ` : ""}

      <button id="dep-close-btn" class="btn btn-outline btn-block" type="button">Fermer</button>
    `);

    bindCopyDepositButtons(document.getElementById("modal-card"));
    const closeBtn = document.getElementById("dep-close-btn");
    if (closeBtn) closeBtn.onclick = closeModal;

    const form = document.getElementById("deposit-form");
    if (form && realUser) {
      form.onsubmit = (e) => {
        e.preventDefault();
        const targetRole = document.getElementById("dep-plan").value;
        const depositNumber = document.getElementById("dep-target").value;
        const senderPhone = document.getElementById("dep-sender").value.trim();
        const reference = document.getElementById("dep-ref").value.trim();
        const note = document.getElementById("dep-note").value.trim();
        if (!senderPhone || !reference) {
          showToast("Renseignez votre numéro d'envoi et la référence de transaction.");
          return;
        }
        const dep = {
          id: uid("dep"),
          userId: realUser.id,
          userName: realUser.fullName,
          username: realUser.username,
          currentRole: realUser.role,
          targetRole,
          amountFcfa: price,
          depositNumber,
          senderPhone,
          reference,
          note,
          status: "EN_ATTENTE",
          createdAt: Date.now()
        };
        if (!Array.isArray(state.deposits)) state.deposits = [];
        state.deposits.unshift(dep);
        state.notifications.unshift({
          id: uid("notif"),
          userId: "u-owner-zeh",
          title: "Nouvelle demande de dépôt",
          body: `${realUser.fullName} (${ROLE_LABELS[targetRole] || targetRole}) a soumis ${formatFcfa(price)} vers ${depositNumber} (Réf : ${reference}).`,
          isRead: false,
          createdAt: Date.now()
        });
        saveState();
        showToast("Demande envoyée ! En attente de validation par le propriétaire.");
        openDepositModal(active, targetRole);
      };
    }
  }

  function showPremiumModal(customMsg) {
    const price = formatFcfa(state.settings.subscriptionPriceFcfa);
    const msg = customMsg || state.settings.premiumPrompt;
    openModal(`
      <h3 style="margin-top:0;color:var(--gold-400);">Compte Employeur Premium requis</h3>
      <p>${esc(msg)}</p>
      <div class="card card-gold" style="padding:12px;">
        <strong>Tarif Employeur Premium : ${esc(price)} / ${state.settings.subscriptionDurationMonths} mois</strong>
        <p class="muted" style="margin:6px 0 0;">Votre compte <strong>Employeur gratuit (0 FCFA)</strong> reste actif pour publier vos offres. Pour débloquer candidatures, achats Produits et messagerie partenaires, effectuez votre dépôt vers l'un des numéros officiels :</p>
        ${renderDepositNumbersHtml()}
      </div>
      <div class="btn-row">
        <button id="modal-deposit-btn" class="btn btn-gold" type="button">Paiement / Dépôt (${esc(price)})</button>
        <button id="modal-close-btn" class="btn btn-outline" type="button">Fermer</button>
      </div>
    `);
    bindCopyDepositButtons(document.getElementById("modal-card"));
    document.getElementById("modal-close-btn").onclick = closeModal;
    document.getElementById("modal-deposit-btn").onclick = () => {
      openDepositModal(getActiveUser(), "EMPLOYEUR_PREMIUM");
    };
  }

  function showWelcomeModal(pendingDepositRole) {
    openModal(`
      <div style="text-align:center;">
        <div class="tag tag-gold" style="margin-bottom:8px;">Nouvelle inscription</div>
        <h3 style="margin:4px 0 10px;color:var(--gold-400);">Bienvenue dans LA LA LA JOB</h3>
        <p style="white-space:pre-line;">${esc(state.settings.welcomeMessage)}</p>
        ${pendingDepositRole ? `
          <div class="card card-gold" style="padding:10px;margin:10px 0;text-align:left;">
            <strong>Activation requise (${esc(ROLE_LABELS[pendingDepositRole] || pendingDepositRole)})</strong>
            <div class="muted" style="font-size:12px;margin-top:4px;">Déposez ${esc(formatFcfa(state.settings.subscriptionPriceFcfa))} sur <strong>${esc(getDepositNumbers().join(" ou "))}</strong> puis envoyez votre référence dans Paiement / Dépôt.</div>
          </div>
          <button id="welcome-deposit" class="btn btn-gold btn-block" style="margin-bottom:8px;" type="button">Aller à Paiement / Dépôt</button>
        ` : ""}
        <button id="welcome-ok" class="btn btn-primary btn-block" type="button">Commencer maintenant</button>
      </div>
    `);
    document.getElementById("welcome-ok").onclick = closeModal;
    const depBtn = document.getElementById("welcome-deposit");
    if (depBtn) {
      depBtn.onclick = () => openDepositModal(getActiveUser(), pendingDepositRole);
    }
  }

  function isBlockedBetween(u1, u2) {
    return state.blockedPairs.some(
      (b) => (b.blockerId === u1 && b.blockedId === u2) || (b.blockerId === u2 && b.blockedId === u1)
    );
  }

  function canFreeEmployerContact(freeEmployerId, targetUserId) {
    const myJobIds = new Set(state.jobs.filter((j) => j.recruiterId === freeEmployerId).map((j) => j.id));
    return state.applications.some((a) => a.candidateId === targetUserId && myJobIds.has(a.jobId));
  }

  function startConversationWith(targetUserId) {
    const active = getActiveUser();
    if (!active) return;
    if (targetUserId === active.id) {
      showToast("C'est votre propre compte.");
      return;
    }
    if (active.role === "EMPLOYEUR_GRATUIT" && !canFreeEmployerContact(active.id, targetUserId)) {
      showPremiumModal();
      return;
    }
    selectedChatPartnerId = targetUserId;
    currentTab = "messages";
    render();
  }

  function openComplaintModal(targetUserId, targetName) {
    openModal(`
      <h3 style="margin-top:0;color:var(--gold-400);">Signaler / Déposer une plainte</h3>
      <p class="muted">Cible : <strong>${esc(targetName)}</strong></p>
      <div class="field">
        <label for="cmp-reason">Motif du signalement</label>
        <select id="cmp-reason" class="select">
          <option value="Annonce ou offre suspecte">Annonce ou offre suspecte</option>
          <option value="Salaire impayé">Salaire impayé</option>
          <option value="Comportement inapproprié">Comportement inapproprié</option>
          <option value="Produit non conforme">Produit non conforme</option>
        </select>
      </div>
      <div class="field">
        <label for="cmp-desc">Description détaillée</label>
        <textarea id="cmp-desc" class="textarea" placeholder="Expliquez les faits constatés..."></textarea>
      </div>
      <label class="checkbox-row">
        <input id="cmp-worked" type="checkbox" />
        <span>J'ai déjà travaillé ou traité directement avec cette personne</span>
      </label>
      <div class="btn-row">
        <button id="cmp-submit" class="btn btn-danger" type="button">Envoyer le signalement</button>
        <button id="cmp-cancel" class="btn btn-outline" type="button">Annuler</button>
      </div>
    `);
    document.getElementById("cmp-cancel").onclick = closeModal;
    document.getElementById("cmp-submit").onclick = () => {
      const active = getActiveUser();
      const reason = document.getElementById("cmp-reason").value;
      const desc = document.getElementById("cmp-desc").value.trim();
      const worked = document.getElementById("cmp-worked").checked;
      if (!desc) {
        showToast("Veuillez décrire le problème.");
        return;
      }
      const existingWorkedCount = state.complaints.filter(
        (c) => c.targetUserId === targetUserId && c.hasWorkedWithTarget
      ).length + (worked ? 1 : 0);
      const autoInvestigation = worked && existingWorkedCount > 3;
      state.complaints.unshift({
        id: uid("cmp"),
        reporterId: active.id,
        reporterName: active.fullName,
        targetUserId: targetUserId,
        targetName: targetName,
        reason: reason,
        description: desc,
        hasWorkedWithTarget: worked,
        status: autoInvestigation ? "ENQUETE_AUTOMATIQUE" : "ENREGISTREE",
        createdAt: Date.now()
      });
      if (autoInvestigation) {
        const target = state.users.find((u) => u.id === targetUserId);
        if (target) target.underInvestigation = true;
      }
      saveState();
      closeModal();
      showToast(autoInvestigation ? "Plainte enregistrée : enquête automatique déclenchée." : "Signalement enregistré.");
      render();
    };
  }

  function openReviewModal(targetUserId, targetName) {
    openModal(`
      <h3 style="margin-top:0;color:var(--gold-400);">Donner un avis sur ${esc(targetName)}</h3>
      <div class="field">
        <label for="rev-rating">Note (sur 5)</label>
        <select id="rev-rating" class="select">
          <option value="5">5 / 5 — Excellent</option>
          <option value="4">4 / 5 — Très bien</option>
          <option value="3">3 / 5 — Correct</option>
          <option value="2">2 / 5 — Moyen</option>
          <option value="1">1 / 5 — À éviter</option>
        </select>
      </div>
      <div class="field">
        <label for="rev-comment">Commentaire</label>
        <textarea id="rev-comment" class="textarea" placeholder="Partagez votre retour d'expérience..."></textarea>
      </div>
      <div class="btn-row">
        <button id="rev-save" class="btn btn-primary" type="button">Publier l'avis</button>
        <button id="rev-cancel" class="btn btn-outline" type="button">Annuler</button>
      </div>
    `);
    document.getElementById("rev-cancel").onclick = closeModal;
    document.getElementById("rev-save").onclick = () => {
      const active = getActiveUser();
      const rating = Number(document.getElementById("rev-rating").value);
      const comment = document.getElementById("rev-comment").value.trim();
      if (!comment) {
        showToast("Ajoutez un commentaire.");
        return;
      }
      state.reviews.unshift({
        id: uid("rev"),
        targetUserId,
        authorName: active.fullName,
        rating,
        comment,
        createdAt: Date.now()
      });
      saveState();
      closeModal();
      showToast("Avis publié !");
      render();
    };
  }

  function openNotificationsModal() {
    const active = getActiveUser();
    const list = state.notifications.filter((n) => n.userId === "ALL" || n.userId === active.id);
    openModal(`
      <div class="section-header" style="margin-top:0;">
        <h3 style="margin:0;color:var(--gold-400);">Notifications (${list.length})</h3>
        <button id="notif-mark-all" class="btn btn-outline" style="min-height:40px;padding:6px 10px;font-size:12px;" type="button">Tout lire</button>
      </div>
      ${list.length === 0 ? '<p class="muted">Aucune notification pour le moment.</p>' : list.map((n) => `
        <div class="card" style="padding:12px;margin-bottom:8px;${n.isRead ? "" : "border-left:4px solid var(--gold-500);"}">
          <strong>${esc(n.title)}</strong>
          <p style="margin:4px 0;">${esc(n.body)}</p>
          <span class="muted" style="font-size:11px;">${formatDate(n.createdAt)}</span>
        </div>
      `).join("")}
      <button id="notif-close" class="btn btn-primary btn-block" type="button">Fermer</button>
    `);
    document.getElementById("notif-close").onclick = closeModal;
    document.getElementById("notif-mark-all").onclick = () => {
      state.notifications.forEach((n) => {
        if (n.userId === "ALL" || n.userId === active.id) n.isRead = true;
      });
      saveState();
      closeModal();
      render();
    };
  }

  function buildCvHtml(user) {
    const loc = [user.quartier, user.city, user.country].filter(Boolean).join(", ");
    return `
      <div class="cv-sheet" id="cv-printable-area">
        <div class="cv-banner">
          <div style="font-size:11px;font-weight:800;color:#F5C451;letter-spacing:1px;">LA LA LA JOB — CURRICULUM VITAE</div>
          <h2 style="margin:4px 0 6px;">${esc(user.fullName)}</h2>
          <div style="font-size:12px;opacity:0.9;">Tél : ${esc(user.phone)} | E-mail : ${esc(user.email)}</div>
          <div style="font-size:12px;opacity:0.9;">Localisation : ${esc(loc)}</div>
        </div>
        <div class="cv-body">
          <div class="cv-section">
            <h4>PRÉSENTATION</h4>
            <p style="margin:4px 0;">${esc(user.bio || "Candidat motivé et disponible via LA LA LA JOB.")}</p>
          </div>
          <div class="cv-section">
            <h4>COMPÉTENCES</h4>
            <p style="margin:4px 0;">${esc(user.skills || "Polyvalent, sérieux, ponctuel.")}</p>
          </div>
          <div class="cv-section">
            <h4>EXPÉRIENCES PROFESSIONNELLES</h4>
            <p style="margin:4px 0;">${esc(user.experiences || "Disponible pour opportunités avec ou sans expérience préalable.")}</p>
          </div>
          <div class="cv-section">
            <h4>DIPLÔMES &amp; FORMATIONS (FACULTATIF)</h4>
            <p style="margin:4px 0;">${esc(user.diplomas || "Profil pratique sans diplôme obligatoire.")}</p>
          </div>
        </div>
      </div>
    `;
  }

  function openCvPreviewModal(user) {
    const cvMarkup = buildCvHtml(user);
    openModal(`
      <h3 style="margin-top:0;color:var(--gold-400);">Aperçu du CV</h3>
      ${cvMarkup}
      <div class="btn-row">
        <button id="cv-print-btn" class="btn btn-navy" type="button">Exporter / Imprimer en PDF</button>
        <button id="cv-share-btn" class="btn btn-outline" type="button">Partager résumé</button>
        <button id="cv-close-btn" class="btn btn-outline" type="button">Fermer</button>
      </div>
    `);
    document.getElementById("cv-close-btn").onclick = closeModal;
    document.getElementById("cv-share-btn").onclick = () => {
      const txt = `CV LA LA LA JOB - ${user.fullName}\nVille : ${user.quartier}, ${user.city} (${user.country})\nTél : ${user.phone}\nCompétences : ${user.skills || "Polyvalent"}`;
      if (window.AndroidBridge && typeof window.AndroidBridge.shareText === "function") {
        window.AndroidBridge.shareText("CV " + user.fullName, txt);
      } else {
        showToast("Résumé CV prêt : " + user.fullName);
      }
    };
    document.getElementById("cv-print-btn").onclick = () => {
      const fullPrintDoc = `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><style>
        body{font-family:Arial,sans-serif;margin:0;padding:20px;color:#10243A;}
        .cv-sheet{border:1px solid #D5E0EC;border-radius:12px;overflow:hidden;}
        .cv-banner{background:#061E36;color:#FFFFFF;padding:18px;}
        .cv-body{padding:18px;}
        .cv-section{margin-bottom:14px;}
        .cv-section h4{margin:0 0 4px;color:#1565C0;border-bottom:1px solid #D5E0EC;padding-bottom:4px;}
      </style></head><body>${cvMarkup}</body></html>`;
      if (window.AndroidBridge && typeof window.AndroidBridge.printCv === "function") {
        window.AndroidBridge.printCv("CV_" + user.fullName.replace(/\s+/g, "_"), fullPrintDoc);
        showToast("Ouverture de l'export PDF...");
      } else if (typeof window.print === "function") {
        window.print();
      }
    };
  }

  function renderAuthScreen() {
    updateInAppBrowserBar();
    const main = document.getElementById("main-content");
    main.classList.add("auth-mode");
    document.getElementById("app-header").classList.add("hidden");
    document.getElementById("demo-role-bar").classList.add("hidden");
    document.getElementById("bottom-nav").classList.add("hidden");

    const hero = `
      <div class="hero-card">
        <div class="auth-hero-brand">
          <div class="auth-hero-logo-wrap">
            <img src="logo_lb.jpg" alt="Logo officiel LA LA LA JOB avec monogramme LB" class="auth-hero-logo" />
          </div>
          <div class="hero-kicker">100% Local • Afrique • Sans API</div>
          <h1 class="hero-title">LA LA LA JOB</h1>
          <p class="hero-sub">L'EMPLOI, LE RECRUTEMENT, LE COMMERCE ET LES OPPORTUNITÉS À PORTÉE DE TOUS.</p>
        </div>
      </div>
      <div class="demo-box">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <div>
            <strong style="color:var(--gold-400);">Accès Démo Instantané</strong>
            <div style="font-size:13px;color:var(--text-main);">Identifiant : <strong>zeh</strong> • Mot de passe : <strong>zeh123</strong></div>
          </div>
          <button id="btn-quick-demo" class="btn btn-navy" style="min-height:44px;padding:8px 14px;" type="button">Connexion démo (zeh)</button>
        </div>
      </div>
      <div class="card" style="padding:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <div>
            <strong style="color:var(--gold-400);">Accès illimité partout</strong>
            <div class="muted" style="font-size:12px;">WhatsApp • TikTok • YouTube • Facebook • Chrome</div>
          </div>
          <button id="btn-auth-share" class="btn btn-gold" style="min-height:44px;padding:8px 12px;" type="button">Ouvrir &amp; Partager</button>
        </div>
      </div>
      <div class="segmented" role="tablist">
        <button id="tab-login" class="${authMode === "login" ? "active" : ""}" type="button">Connexion</button>
        <button id="tab-register" class="${authMode === "register" ? "active" : ""}" type="button">Inscription</button>
        <button id="tab-recovery" class="${authMode === "recovery" ? "active" : ""}" type="button">Mot de passe</button>
      </div>
    `;

    let body = "";
    if (authMode === "login") {
      body = `
        <form id="login-form" class="card">
          <h2 class="section-title" style="margin-bottom:10px;">Se connecter</h2>
          <div class="field">
            <label for="login-id">Identifiant / E-mail / Téléphone</label>
            <input id="login-id" class="input" type="text" autocapitalize="none" autocomplete="username" placeholder="Ex : zeh" value="zeh" />
          </div>
          <div class="field">
            <label for="login-pass">Mot de passe</label>
            <input id="login-pass" class="input" type="password" autocomplete="current-password" placeholder="••••••••" value="zeh123" />
          </div>
          <button id="btn-login-submit" class="btn btn-primary btn-block" type="submit">Se connecter</button>
          <p class="muted" style="margin:12px 0 0;font-size:12px;">
            Autres comptes locaux : <code>amina</code> / <code>demo123</code> (Chercheur), <code>boutique</code> / <code>demo123</code> (Employeur gratuit), <code>partenaire</code> / <code>demo123</code> (Partenaire).
          </p>
        </form>
      `;
    } else if (authMode === "register") {
      const countryOptions = COUNTRIES.map((c) => `<option value="${esc(c.name)}">${esc(c.name)}</option>`).join("");
      const cityOptions = COUNTRIES[0].cities.map((ct) => `<option value="${esc(ct)}">${esc(ct)}</option>`).join("");
      body = `
        <div class="card">
          <h2 class="section-title" style="margin-bottom:10px;">Créer un compte local</h2>
          <div class="field">
            <label for="reg-role">Type de compte</label>
            <select id="reg-role" class="select">
              <option value="CHERCHEUR">Chercheur d'emploi (${formatFcfa(state.settings.subscriptionPriceFcfa)} / an — démo)</option>
              <option value="EMPLOYEUR_GRATUIT">Employeur gratuit (Gratuit)</option>
              <option value="EMPLOYEUR_PREMIUM">Employeur Premium (${formatFcfa(state.settings.subscriptionPriceFcfa)} / an — démo)</option>
              <option value="PARTENAIRE">Partenaire (${formatFcfa(state.settings.subscriptionPriceFcfa)} / an — démo)</option>
            </select>
          </div>
          <div class="form-grid-2">
            <div class="field">
              <label for="reg-name">Nom complet</label>
              <input id="reg-name" class="input" type="text" placeholder="Ex : Paul Mbarga" />
            </div>
            <div class="field">
              <label for="reg-user">Identifiant</label>
              <input id="reg-user" class="input" type="text" placeholder="Ex : paul237" />
            </div>
          </div>
          <div class="form-grid-2">
            <div class="field">
              <label for="reg-email">E-mail</label>
              <input id="reg-email" class="input" type="email" placeholder="paul@mail.com" />
            </div>
            <div class="field">
              <label for="reg-phone">Téléphone</label>
              <input id="reg-phone" class="input" type="tel" placeholder="+237 6..." />
            </div>
          </div>
          <div class="form-grid-2">
            <div class="field">
              <label for="reg-country">Pays</label>
              <select id="reg-country" class="select">${countryOptions}</select>
            </div>
            <div class="field">
              <label for="reg-city">Ville</label>
              <select id="reg-city" class="select">${cityOptions}</select>
            </div>
          </div>
          <div class="form-grid-2">
            <div class="field">
              <label for="reg-quartier">Quartier</label>
              <input id="reg-quartier" class="input" type="text" placeholder="Ex : Akwa, Bastos..." />
            </div>
            <div class="field">
              <label for="reg-ref">Code parrainage (optionnel)</label>
              <input id="reg-ref" class="input" type="text" placeholder="Ex : SAMUEL26" value="${esc(initialRefCode)}" />
            </div>
          </div>
          <div class="field">
            <label for="reg-pass">Mot de passe (min. 6 caractères)</label>
            <input id="reg-pass" class="input" type="password" placeholder="••••••" />
          </div>
          <div class="card card-navy" style="padding:10px;margin:0 0 10px;">
            <div style="font-size:12px;color:var(--gold-400);font-weight:800;margin-bottom:4px;">Dépôt pour comptes payants (${esc(formatFcfa(state.settings.subscriptionPriceFcfa))} / ${state.settings.subscriptionDurationMonths} mois)</div>
            <div style="font-size:12px;">Numéros officiels : <strong style="color:var(--gold-400);">${esc(getDepositNumbers().join(" • "))}</strong></div>
            <div class="muted" style="font-size:11.5px;margin-top:3px;"><strong>Employeur gratuit</strong> : 0 FCFA (aucun dépôt requis pour publier vos offres).</div>
          </div>
          <button id="btn-register-submit" class="btn btn-gold btn-block" type="button">Créer mon compte</button>
        </div>
      `;
    } else {
      body = `
        <div class="card">
          <h2 class="section-title" style="margin-bottom:10px;">Récupération de mot de passe (démo locale)</h2>
          <div class="field">
            <label for="rec-id">E-mail ou identifiant</label>
            <input id="rec-id" class="input" type="text" placeholder="Ex : zeh ou amina@lalalajob.demo" />
          </div>
          <button id="btn-rec-code" class="btn btn-outline btn-block" type="button">Générer un code de réinitialisation</button>
          <div id="rec-code-box" class="hidden" style="margin-top:12px;">
            <div class="field">
              <label for="rec-code-input">Code reçu</label>
              <input id="rec-code-input" class="input" type="text" placeholder="6 chiffres" />
            </div>
            <div class="field">
              <label for="rec-new-pass">Nouveau mot de passe</label>
              <input id="rec-new-pass" class="input" type="password" placeholder="••••••" />
            </div>
            <button id="btn-rec-reset" class="btn btn-primary btn-block" type="button">Valider le nouveau mot de passe</button>
          </div>
        </div>
      `;
    }

    main.innerHTML = hero + body;

    document.getElementById("btn-quick-demo").onclick = () => {
      loginWithCredentials("zeh", "zeh123");
    };
    const authShareBtn = document.getElementById("btn-auth-share");
    if (authShareBtn) {
      authShareBtn.onclick = () => openShareHubModal(initialRefCode);
    }
    document.getElementById("tab-login").onclick = () => { authMode = "login"; render(); };
    document.getElementById("tab-register").onclick = () => { authMode = "register"; render(); };
    document.getElementById("tab-recovery").onclick = () => { authMode = "recovery"; render(); };

    if (authMode === "login") {
      const doLogin = (e) => {
        if (e && e.preventDefault) e.preventDefault();
        const id = document.getElementById("login-id").value.trim();
        const pw = document.getElementById("login-pass").value;
        loginWithCredentials(id, pw);
      };
      document.getElementById("login-form").onsubmit = doLogin;
      document.getElementById("btn-login-submit").onclick = doLogin;
    } else if (authMode === "register") {
      const countrySel = document.getElementById("reg-country");
      const citySel = document.getElementById("reg-city");
      countrySel.onchange = () => {
        const c = COUNTRIES.find((x) => x.name === countrySel.value) || COUNTRIES[0];
        citySel.innerHTML = c.cities.map((ct) => `<option value="${esc(ct)}">${esc(ct)}</option>`).join("");
      };
      document.getElementById("btn-register-submit").onclick = handleRegister;
    } else {
      document.getElementById("btn-rec-code").onclick = () => {
        const key = document.getElementById("rec-id").value.trim().toLowerCase();
        const user = state.users.find(
          (u) => u.username.toLowerCase() === key || u.email.toLowerCase() === key || u.phone.toLowerCase() === key
        );
        if (!user) {
          showToast("Aucun compte trouvé.");
          return;
        }
        const code = String(Math.floor(100000 + Math.random() * 900000));
        state.recoveryCodes[user.id] = code;
        saveState();
        document.getElementById("rec-code-box").classList.remove("hidden");
        showToast("Code local généré : " + code);
      };
      document.getElementById("btn-rec-reset").onclick = () => {
        const key = document.getElementById("rec-id").value.trim().toLowerCase();
        const code = document.getElementById("rec-code-input").value.trim();
        const np = document.getElementById("rec-new-pass").value;
        const user = state.users.find(
          (u) => u.username.toLowerCase() === key || u.email.toLowerCase() === key || u.phone.toLowerCase() === key
        );
        if (!user || state.recoveryCodes[user.id] !== code) {
          showToast("Code invalide.");
          return;
        }
        if (np.length < 6) {
          showToast("Minimum 6 caractères.");
          return;
        }
        user.password = np;
        delete state.recoveryCodes[user.id];
        saveState();
        authMode = "login";
        showToast("Mot de passe réinitialisé !");
        render();
      };
    }
  }

  function loginWithCredentials(identifier, password) {
    const idLower = (identifier || "").trim().toLowerCase();
    const passTrim = (password || "").trim();
    const user = state.users.find((u) => {
      const matchesId =
        u.username.toLowerCase() === idLower ||
        u.email.toLowerCase() === idLower ||
        u.phone.toLowerCase() === idLower;
      if (!matchesId) return false;
      if (u.username.toLowerCase() === "zeh") {
        return passTrim.toLowerCase() === "zeh123" || u.password === passTrim;
      }
      return u.password === passTrim || u.password === password;
    });
    if (!user) {
      showToast("Identifiant ou mot de passe incorrect. Démo : zeh / zeh123");
      return;
    }
    if (user.suspended) {
      showToast("Ce compte est actuellement suspendu par l'administrateur.");
      return;
    }
    currentUserId = user.id;
    zehPreviewRole = null;
    currentTab = getTabsForRole(user.role)[0].id;
    showToast("Connecté : " + user.fullName);
    render();
  }

  function handleRegister() {
    const role = document.getElementById("reg-role").value;
    const fullName = document.getElementById("reg-name").value.trim();
    const username = document.getElementById("reg-user").value.trim().toLowerCase();
    const email = document.getElementById("reg-email").value.trim();
    const phone = document.getElementById("reg-phone").value.trim();
    const country = document.getElementById("reg-country").value;
    const city = document.getElementById("reg-city").value;
    const quartier = document.getElementById("reg-quartier").value.trim();
    const refCode = document.getElementById("reg-ref").value.trim().toUpperCase();
    const password = document.getElementById("reg-pass").value;

    if (!fullName || !username || password.length < 6) {
      showToast("Nom, identifiant et mot de passe (6+ car.) requis.");
      return;
    }
    if (state.users.some((u) => u.username.toLowerCase() === username || (email && u.email.toLowerCase() === email.toLowerCase()))) {
      showToast("Cet identifiant ou e-mail existe déjà.");
      return;
    }

    const now = Date.now();
    const newUser = {
      id: uid("u"),
      username,
      fullName,
      email: email || username + "@lalalajob.local",
      phone: phone || "+237 600 00 00 00",
      password,
      role,
      isOwner: false,
      verifiedRecruiter: false,
      suspended: false,
      underInvestigation: false,
      country,
      city,
      quartier,
      companyName: role.startsWith("EMPLOYEUR") || role === "PARTENAIRE" ? fullName : "",
      companyDesc: "",
      skills: "",
      diplomas: "",
      experiences: "",
      bio: "",
      photoData: "",
      referralCode: role === "PARTENAIRE" ? ("PART-" + username.toUpperCase().slice(0, 6)) : "",
      subscriptionActive: role === "EMPLOYEUR_GRATUIT",
      subscriptionExpiry: role === "EMPLOYEUR_GRATUIT" ? (now + 365 * 24 * 60 * 60 * 1000) : now
    };
    state.users.push(newUser);

    if (refCode) {
      const partner = state.users.find((u) => u.role === "PARTENAIRE" && u.referralCode === refCode);
      if (partner) {
        state.referrals.push({
          id: uid("ref"),
          partnerId: partner.id,
          referredUserId: newUser.id,
          referredName: fullName,
          city,
          validated: false,
          fraudFlagged: false,
          createdAt: now
        });
      }
    }

    currentUserId = newUser.id;
    zehPreviewRole = null;
    currentTab = getTabsForRole(newUser.role)[0].id;
    saveState();
    render();
    showWelcomeModal(role === "EMPLOYEUR_GRATUIT" ? null : role);
  }

  function renderJobsTab(active) {
    const cityOptions = ["Toutes villes"];
    COUNTRIES.forEach((c) => c.cities.forEach((ct) => { if (!cityOptions.includes(ct)) cityOptions.push(ct); }));

    const filtered = state.jobs.filter((j) => {
      if (j.status !== "PUBLIEE") return false;
      const q = jobFilters.query.trim().toLowerCase();
      if (q && !(j.title + " " + j.companyName + " " + j.description + " " + j.quartier).toLowerCase().includes(q)) return false;
      if (jobFilters.country !== "Tous" && j.country !== jobFilters.country) return false;
      if (jobFilters.city && j.city !== jobFilters.city) return false;
      if (jobFilters.quartier.trim() && !j.quartier.toLowerCase().includes(jobFilters.quartier.trim().toLowerCase())) return false;
      if (jobFilters.category !== "Toutes catégories" && j.category !== jobFilters.category) return false;
      if (jobFilters.minSalary && Number(j.salaryFcfa) < Number(jobFilters.minSalary)) return false;
      if (jobFilters.urgentOnly && !j.isUrgent) return false;
      if (jobFilters.noDiplomaOnly && !j.noDiplomaRequired) return false;
      if (jobFilters.noExperienceOnly && !j.noExperienceRequired) return false;
      if (jobFilters.schedule !== "Tous" && j.schedule !== jobFilters.schedule) return false;
      return true;
    });

    const myAppliedIds = new Set(state.applications.filter((a) => a.candidateId === active.id).map((a) => a.jobId));

    return `
      <div class="hero-card" style="padding:16px;">
        <div class="home-hero-flex">
          <div class="home-hero-logo-wrap">
            <img src="logo_lb.jpg" alt="Logo officiel LA LA LA JOB LB" class="home-hero-logo" />
          </div>
          <div>
            <div class="hero-kicker">Sans diplôme exigé • Recrutement direct</div>
            <h2 class="hero-title" style="font-size:19px;">Trouver une opportunité</h2>
            <p class="hero-sub">Filtrez par pays, ville, quartier, catégorie ou salaire.</p>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="field">
          <label for="f-query">Mot-clé, métier ou quartier</label>
          <input id="f-query" class="input" type="text" placeholder="Ex : Vendeur, Livreur, Makepe..." value="${esc(jobFilters.query)}" />
        </div>
        <div class="form-grid-2">
          <div class="field">
            <label for="f-country">Pays</label>
            <select id="f-country" class="select">
              <option value="Tous">Tous pays</option>
              ${COUNTRIES.map((c) => `<option value="${esc(c.name)}" ${jobFilters.country === c.name ? "selected" : ""}>${esc(c.name)}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="f-city">Ville</label>
            <select id="f-city" class="select">
              <option value="">Toutes villes</option>
              ${cityOptions.slice(1).map((ct) => `<option value="${esc(ct)}" ${jobFilters.city === ct ? "selected" : ""}>${esc(ct)}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="form-grid-2">
          <div class="field">
            <label for="f-cat">Catégorie</label>
            <select id="f-cat" class="select">
              ${CATEGORIES.map((cat) => `<option value="${esc(cat)}" ${jobFilters.category === cat ? "selected" : ""}>${esc(cat)}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="f-sal">Salaire min. (FCFA)</label>
            <input id="f-sal" class="input" type="number" placeholder="Ex : 60000" value="${esc(jobFilters.minSalary)}" />
          </div>
        </div>
        <div class="chip-row">
          <button class="chip ${jobFilters.urgentOnly ? "active" : ""}" data-filter-toggle="urgentOnly" type="button">Recrutement urgent</button>
          <button class="chip ${jobFilters.noDiplomaOnly ? "active" : ""}" data-filter-toggle="noDiplomaOnly" type="button">Sans diplôme</button>
          <button class="chip ${jobFilters.noExperienceOnly ? "active" : ""}" data-filter-toggle="noExperienceOnly" type="button">Sans expérience</button>
          <button class="chip ${jobFilters.schedule === "Temps partiel" ? "active" : ""}" data-schedule="Temps partiel" type="button">Temps partiel</button>
          <button class="chip ${jobFilters.schedule === "Temps plein" ? "active" : ""}" data-schedule="Temps plein" type="button">Temps plein</button>
        </div>
      </div>

      <div class="section-header">
        <h3 class="section-title">${filtered.length} offre(s) disponible(s)</h3>
        <button id="f-reset" class="btn btn-outline" style="min-height:40px;padding:6px 10px;font-size:12px;" type="button">Réinitialiser</button>
      </div>

      ${filtered.length === 0 ? `
        <div class="card" style="text-align:center;">
          <strong>Aucune offre ne correspond aux filtres</strong>
          <p class="muted">Essayez d'élargir la ville ou la catégorie.</p>
        </div>
      ` : filtered.map((j) => {
        const applied = myAppliedIds.has(j.id);
        return `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
              <div>
                <h3 style="margin:0 0 3px;font-size:16px;color:var(--gold-400);">${esc(j.title)}</h3>
                <div class="muted">${esc(j.companyName)} ${j.recruiterVerified ? '<span class="tag tag-green">Recruteur vérifié</span>' : ""}</div>
              </div>
              <span class="tag tag-gold">${esc(j.remuneration || formatFcfa(j.salaryFcfa))}</span>
            </div>
            <div class="chip-row">
              <span class="tag tag-blue">${esc(j.category)}</span>
              <span class="tag tag-blue">${esc(j.quartier ? j.quartier + ", " : "")}${esc(j.city)} (${esc(j.country)})</span>
              ${j.isUrgent ? '<span class="tag tag-red">URGENT</span>' : ""}
              ${j.noDiplomaRequired ? '<span class="tag tag-green">Sans diplôme</span>' : ""}
              ${j.noExperienceRequired ? '<span class="tag tag-green">Sans expérience</span>' : ""}
            </div>
            <p style="margin:6px 0;">${esc(j.description)}</p>
            <div class="muted" style="font-size:12px;">
              ${esc(j.schedule)} • ${esc(j.contractType)} • ${j.positionsCount} poste(s) • Conditions : ${esc(j.conditions || "Ouvert à tous")}
            </div>
            <div class="btn-row">
              ${applied
                ? '<button class="btn btn-success" disabled type="button">Candidature envoyée ✓</button>'
                : `<button class="btn btn-primary" data-apply-job="${esc(j.id)}" type="button">Postuler</button>`
              }
              <button class="btn btn-outline" data-contact-user="${esc(j.recruiterId)}" type="button">Contacter</button>
              <button class="btn btn-outline" data-review-user="${esc(j.recruiterId)}" data-review-name="${esc(j.companyName)}" type="button">Avis</button>
              <button class="btn btn-danger" data-report-user="${esc(j.recruiterId)}" data-report-name="${esc(j.companyName)}" type="button">Signaler</button>
            </div>
          </div>
        `;
      }).join("")}
    `;
  }

  function bindJobsTabEvents(active) {
    document.getElementById("f-query").oninput = (e) => { jobFilters.query = e.target.value; render(); };
    document.getElementById("f-country").onchange = (e) => { jobFilters.country = e.target.value; render(); };
    document.getElementById("f-city").onchange = (e) => { jobFilters.city = e.target.value; render(); };
    document.getElementById("f-cat").onchange = (e) => { jobFilters.category = e.target.value; render(); };
    document.getElementById("f-sal").oninput = (e) => { jobFilters.minSalary = e.target.value; render(); };
    document.getElementById("f-reset").onclick = () => {
      jobFilters = { query: "", country: "Tous", city: "", quartier: "", category: "Toutes catégories", minSalary: "", urgentOnly: false, noDiplomaOnly: false, noExperienceOnly: false, schedule: "Tous" };
      render();
    };
    document.querySelectorAll("[data-filter-toggle]").forEach((btn) => {
      btn.onclick = () => {
        const key = btn.getAttribute("data-filter-toggle");
        jobFilters[key] = !jobFilters[key];
        render();
      };
    });
    document.querySelectorAll("[data-schedule]").forEach((btn) => {
      btn.onclick = () => {
        const val = btn.getAttribute("data-schedule");
        jobFilters.schedule = jobFilters.schedule === val ? "Tous" : val;
        render();
      };
    });
    document.querySelectorAll("[data-apply-job]").forEach((btn) => {
      btn.onclick = () => {
        if (active.role === "EMPLOYEUR_GRATUIT") {
          showPremiumModal();
          return;
        }
        const jobId = btn.getAttribute("data-apply-job");
        const job = state.jobs.find((x) => x.id === jobId);
        if (!job) return;
        openModal(`
          <h3 style="margin-top:0;color:var(--gold-400);">Postuler : ${esc(job.title)}</h3>
          <p class="muted">${esc(job.companyName)} — ${esc(job.city)}</p>
          <div class="field">
            <label for="app-msg">Message de motivation</label>
            <textarea id="app-msg" class="textarea" placeholder="Présentez votre motivation et votre disponibilité..."></textarea>
          </div>
          <div class="btn-row">
            <button id="app-send" class="btn btn-primary" type="button">Envoyer ma candidature</button>
            <button id="app-cancel" class="btn btn-outline" type="button">Annuler</button>
          </div>
        `);
        document.getElementById("app-cancel").onclick = closeModal;
        document.getElementById("app-send").onclick = () => {
          const msg = document.getElementById("app-msg").value.trim() || "Candidature envoyée via LA LA LA JOB.";
          state.applications.unshift({
            id: uid("app"),
            jobId: job.id,
            jobTitle: job.title,
            recruiterId: job.recruiterId,
            candidateId: active.id,
            candidateName: active.fullName,
            message: msg,
            status: "EN_ATTENTE",
            employerNote: "",
            createdAt: Date.now()
          });
          saveState();
          closeModal();
          showToast("Candidature envoyée avec succès !");
          render();
        };
      };
    });
  }

  function renderApplicationsTab(active) {
    const mine = state.applications.filter((a) => a.candidateId === active.id);
    const statusMap = {
      EN_ATTENTE: { label: "En attente", cls: "tag-orange" },
      PRESELECTIONNE: { label: "Présélectionné(e)", cls: "tag-blue" },
      ACCEPTE: { label: "Accepté(e)", cls: "tag-green" },
      REFUSE: { label: "Non retenu(e)", cls: "tag-red" }
    };
    return `
      <div class="section-header">
        <h2 class="section-title">Suivi de mes candidatures (${mine.length})</h2>
      </div>
      ${mine.length === 0 ? `
        <div class="card" style="text-align:center;">
          <strong>Aucune candidature envoyée</strong>
          <p class="muted">Consultez les offres disponibles pour postuler en 1 clic.</p>
        </div>
      ` : mine.map((a) => {
        const st = statusMap[a.status] || statusMap.EN_ATTENTE;
        return `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
              <strong>${esc(a.jobTitle)}</strong>
              <span class="tag ${st.cls}">${st.label}</span>
            </div>
            <p style="margin:8px 0 4px;">${esc(a.message)}</p>
            ${a.employerNote ? `<div class="card card-gold" style="padding:10px;margin:8px 0;"><strong>Réponse recruteur :</strong> ${esc(a.employerNote)}</div>` : ""}
            <div class="btn-row">
              <button class="btn btn-outline" data-contact-user="${esc(a.recruiterId)}" type="button">Écrire au recruteur</button>
            </div>
          </div>
        `;
      }).join("")}
    `;
  }

  function renderRecruiterJobsTab(active) {
    const myJobs = state.jobs.filter((j) => j.recruiterId === active.id);
    const editing = editingJobId ? myJobs.find((j) => j.id === editingJobId) : null;
    const isFree = active.role === "EMPLOYEUR_GRATUIT";

    return `
      ${isFree ? `
        <div class="card card-gold">
          <strong>Compte Employeur gratuit actif (0 FCFA)</strong>
          <p class="muted" style="margin:4px 0 8px;">Publiez vos offres et contactez vos candidats gratuitement. Passez à Employeur Premium pour acheter des produits ou contacter d'autres partenaires.</p>
          <button id="btn-free-upgrade-banner" class="btn btn-navy" type="button">Découvrir Employeur Premium (${formatFcfa(state.settings.subscriptionPriceFcfa)} / an)</button>
        </div>
      ` : ""}

      <div class="card">
        <h3 class="section-title" style="margin-bottom:10px;">${editing ? "Modifier l'annonce" : "Publier une nouvelle offre d'emploi"}</h3>
        <div class="field">
          <label for="job-title">Intitulé du poste</label>
          <input id="job-title" class="input" type="text" value="${esc(editing ? editing.title : "")}" placeholder="Ex : Caissier(ère), Chauffeur, Cuisinier..." />
        </div>
        <div class="form-grid-2">
          <div class="field">
            <label for="job-company">Entreprise / Activité</label>
            <input id="job-company" class="input" type="text" value="${esc(editing ? editing.companyName : (active.companyName || active.fullName))}" />
          </div>
          <div class="field">
            <label for="job-cat">Catégorie</label>
            <select id="job-cat" class="select">
              ${CATEGORIES.slice(1).map((c) => `<option value="${esc(c)}" ${(editing && editing.category === c) ? "selected" : ""}>${esc(c)}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="form-grid-2">
          <div class="field">
            <label for="job-country">Pays</label>
            <select id="job-country" class="select">
              ${COUNTRIES.map((c) => `<option value="${esc(c.name)}" ${((editing ? editing.country : active.country) === c.name) ? "selected" : ""}>${esc(c.name)}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="job-city">Ville</label>
            <input id="job-city" class="input" type="text" value="${esc(editing ? editing.city : active.city)}" placeholder="Douala" />
          </div>
        </div>
        <div class="form-grid-2">
          <div class="field">
            <label for="job-quartier">Quartier</label>
            <input id="job-quartier" class="input" type="text" value="${esc(editing ? editing.quartier : active.quartier)}" placeholder="Akwa, Bastos..." />
          </div>
          <div class="field">
            <label for="job-salary">Rémunération (FCFA)</label>
            <input id="job-salary" class="input" type="number" value="${esc(editing ? editing.salaryFcfa : 75000)}" />
          </div>
        </div>
        <div class="form-grid-2">
          <div class="field">
            <label for="job-schedule">Horaires</label>
            <select id="job-schedule" class="select">
              <option value="Temps plein" ${editing && editing.schedule === "Temps plein" ? "selected" : ""}>Temps plein</option>
              <option value="Temps partiel" ${editing && editing.schedule === "Temps partiel" ? "selected" : ""}>Temps partiel</option>
            </select>
          </div>
          <div class="field">
            <label for="job-positions">Nombre de postes</label>
            <input id="job-positions" class="input" type="number" value="${esc(editing ? editing.positionsCount : 1)}" />
          </div>
        </div>
        <div class="field">
          <label for="job-desc">Description des missions</label>
          <textarea id="job-desc" class="textarea" placeholder="Décrivez le poste simplement...">${esc(editing ? editing.description : "")}</textarea>
        </div>
        <div class="chip-row">
          <label class="checkbox-row"><input id="job-urgent" type="checkbox" ${editing && editing.isUrgent ? "checked" : ""} /> <span>Recrutement urgent</span></label>
          <label class="checkbox-row"><input id="job-nodiploma" type="checkbox" ${(!editing || editing.noDiplomaRequired) ? "checked" : ""} /> <span>Sans diplôme</span></label>
          <label class="checkbox-row"><input id="job-noexp" type="checkbox" ${(!editing || editing.noExperienceRequired) ? "checked" : ""} /> <span>Sans expérience</span></label>
        </div>
        <div class="btn-row">
          <button id="btn-save-job" class="btn btn-primary" type="button">${editing ? "Enregistrer les modifications" : "Publier l'offre"}</button>
          ${editing ? '<button id="btn-cancel-edit-job" class="btn btn-outline" type="button">Annuler</button>' : ""}
        </div>
      </div>

      <h3 class="section-title">Mes annonces (${myJobs.length})</h3>
      ${myJobs.map((j) => `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
            <div>
              <strong>${esc(j.title)}</strong>
              <div class="muted">${esc(j.quartier)}, ${esc(j.city)} • ${formatFcfa(j.salaryFcfa)}</div>
            </div>
            <span class="tag ${j.status === "PUBLIEE" ? "tag-green" : "tag-orange"}">${esc(j.status)}</span>
          </div>
          <div class="btn-row">
            <button class="btn btn-outline" data-edit-job="${esc(j.id)}" type="button">Modifier</button>
            <button class="btn btn-outline" data-toggle-job="${esc(j.id)}" type="button">${j.status === "PUBLIEE" ? "Mettre en pause" : "Republier"}</button>
            <button class="btn btn-danger" data-delete-job="${esc(j.id)}" type="button">Supprimer</button>
          </div>
        </div>
      `).join("")}
    `;
  }

  function bindRecruiterJobsEvents(active) {
    const upBtn = document.getElementById("btn-free-upgrade-banner");
    if (upBtn) upBtn.onclick = () => showPremiumModal();

    const cancelEdit = document.getElementById("btn-cancel-edit-job");
    if (cancelEdit) cancelEdit.onclick = () => { editingJobId = null; render(); };

    document.getElementById("btn-save-job").onclick = () => {
      const title = document.getElementById("job-title").value.trim();
      const companyName = document.getElementById("job-company").value.trim() || active.fullName;
      const category = document.getElementById("job-cat").value;
      const country = document.getElementById("job-country").value;
      const city = document.getElementById("job-city").value.trim() || "Douala";
      const quartier = document.getElementById("job-quartier").value.trim();
      const salaryFcfa = Number(document.getElementById("job-salary").value) || 0;
      const schedule = document.getElementById("job-schedule").value;
      const positionsCount = Math.max(1, Number(document.getElementById("job-positions").value) || 1);
      const description = document.getElementById("job-desc").value.trim();
      const isUrgent = document.getElementById("job-urgent").checked;
      const noDiplomaRequired = document.getElementById("job-nodiploma").checked;
      const noExperienceRequired = document.getElementById("job-noexp").checked;

      if (!title || !description) {
        showToast("Veuillez saisir le titre et la description.");
        return;
      }

      if (editingJobId) {
        const j = state.jobs.find((x) => x.id === editingJobId);
        if (j) {
          Object.assign(j, {
            title, companyName, category, country, city, quartier, salaryFcfa,
            remuneration: formatFcfa(salaryFcfa) + " / mois", schedule, positionsCount,
            description, isUrgent, noDiplomaRequired, noExperienceRequired
          });
        }
        editingJobId = null;
        showToast("Annonce mise à jour !");
      } else {
        state.jobs.unshift({
          id: uid("job"),
          recruiterId: active.id,
          recruiterName: companyName,
          recruiterVerified: active.verifiedRecruiter,
          title, companyName, description, positionsCount, salaryFcfa,
          remuneration: formatFcfa(salaryFcfa) + " / mois",
          workDuration: "Indéterminée",
          schedule,
          contractType: "CDI / CDD",
          conditions: noDiplomaRequired ? "Sans diplôme exigé" : "Selon profil",
          category, country, city, quartier,
          isUrgent, noDiplomaRequired, noExperienceRequired,
          status: "PUBLIEE",
          createdAt: Date.now()
        });
        showToast("Offre publiée !");
      }
      saveState();
      render();
    };

    document.querySelectorAll("[data-edit-job]").forEach((btn) => {
      btn.onclick = () => { editingJobId = btn.getAttribute("data-edit-job"); render(); };
    });
    document.querySelectorAll("[data-toggle-job]").forEach((btn) => {
      btn.onclick = () => {
        const j = state.jobs.find((x) => x.id === btn.getAttribute("data-toggle-job"));
        if (j) j.status = j.status === "PUBLIEE" ? "SUSPENDUE" : "PUBLIEE";
        saveState();
        render();
      };
    });
    document.querySelectorAll("[data-delete-job]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.getAttribute("data-delete-job");
        state.jobs = state.jobs.filter((x) => x.id !== id);
        saveState();
        showToast("Annonce supprimée.");
        render();
      };
    });
  }

  function renderRecruiterApplicantsTab(active) {
    const received = state.applications.filter((a) => a.recruiterId === active.id);
    return `
      <h2 class="section-title">Candidatures reçues (${received.length})</h2>
      ${received.length === 0 ? `
        <div class="card"><p class="muted" style="margin:0;">Aucune candidature reçue pour le moment.</p></div>
      ` : received.map((a) => {
        const cand = state.users.find((u) => u.id === a.candidateId);
        return `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
              <div>
                <strong>${esc(a.candidateName)}</strong>
                <div class="muted">${esc(a.jobTitle)}</div>
              </div>
              <span class="tag tag-blue">${esc(a.status)}</span>
            </div>
            <p style="margin:8px 0;">${esc(a.message)}</p>
            ${cand ? `<div class="muted" style="font-size:12px;">Compétences : ${esc(cand.skills || "Non précisé")} • ${esc(cand.quartier)}, ${esc(cand.city)}</div>` : ""}
            <div class="btn-row">
              ${cand ? `<button class="btn btn-outline" data-view-cv="${esc(cand.id)}" type="button">Voir CV</button>` : ""}
              <button class="btn btn-primary" data-app-status="${esc(a.id)}:PRESELECTIONNE" type="button">Présélectionner</button>
              <button class="btn btn-success" data-app-status="${esc(a.id)}:ACCEPTE" type="button">Accepter</button>
              <button class="btn btn-danger" data-app-status="${esc(a.id)}:REFUSE" type="button">Refuser</button>
              <button class="btn btn-outline" data-contact-user="${esc(a.candidateId)}" type="button">Contacter</button>
            </div>
          </div>
        `;
      }).join("")}
    `;
  }

  function bindRecruiterApplicantsEvents() {
    document.querySelectorAll("[data-view-cv]").forEach((btn) => {
      btn.onclick = () => {
        const cand = state.users.find((u) => u.id === btn.getAttribute("data-view-cv"));
        if (cand) openCvPreviewModal(cand);
      };
    });
    document.querySelectorAll("[data-app-status]").forEach((btn) => {
      btn.onclick = () => {
        const [appId, nextStatus] = btn.getAttribute("data-app-status").split(":");
        const app = state.applications.find((a) => a.id === appId);
        if (app) {
          app.status = nextStatus;
          app.employerNote = nextStatus === "ACCEPTE" ? "Félicitations ! Votre candidature est retenue." : nextStatus === "PRESELECTIONNE" ? "Votre profil est présélectionné." : "Poste pourvu.";
          saveState();
          showToast("Statut mis à jour : " + nextStatus);
          render();
        }
      };
    });
  }

  function renderPartnerTab(active) {
    const refs = state.referrals.filter((r) => r.partnerId === active.id);
    const validRefs = refs.filter((r) => r.validated && !r.fraudFlagged);
    const comms = state.commissions.filter((c) => c.partnerId === active.id);
    const totalFcfa = comms.reduce((s, c) => s + Number(c.amountFcfa || 0), 0);
    const myProducts = state.products.filter((p) => p.partnerId === active.id);
    const code = active.referralCode || ("PART-" + active.username.toUpperCase());
    const shareLink = getEffectiveShareUrl(code);
    const threshold = state.settings.referralThreshold || 20;
    const remainder = validRefs.length % threshold;

    return `
      <div class="card card-navy">
        <div class="hero-kicker">Espace Partenaire officiel • Illimité</div>
        <h2 style="margin:2px 0 8px;">Code : ${esc(code)}</h2>
        <div style="font-size:13px;opacity:0.9;word-break:break-all;margin-bottom:10px;">
          ${shareLink ? `Lien : ${esc(shareLink)}` : "Partagez votre code sur Chrome, WhatsApp, Facebook et TikTok sans limite."}
        </div>
        <div class="share-grid">
          <button id="btn-part-chrome" class="btn-platform btn-chrome" type="button">Google Chrome</button>
          <button id="btn-part-whatsapp" class="btn-platform btn-whatsapp" type="button">WhatsApp</button>
          <button id="btn-part-facebook" class="btn-platform btn-facebook" type="button">Facebook</button>
          <button id="btn-part-tiktok" class="btn-platform btn-tiktok" type="button">TikTok</button>
        </div>
        <div class="btn-row">
          <button id="btn-share-ref" class="btn btn-gold" type="button">Plus d'options / HTML</button>
          <button id="btn-copy-ref" class="btn btn-outline" style="color:#FFF;border-color:rgba(255,255,255,0.35);background:transparent;" type="button">Copier le code</button>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-box">
          <div class="stat-value">${validRefs.length}</div>
          <div class="stat-label">Filleuls validés</div>
        </div>
        <div class="stat-box">
          <div class="stat-value">${formatFcfa(totalFcfa)}</div>
          <div class="stat-label">Commissions gagnées</div>
        </div>
        <div class="stat-box">
          <div class="stat-value">${remainder} / ${threshold}</div>
          <div class="stat-label">Tranche en cours (${formatFcfa(state.settings.referralRewardFcfa)})</div>
        </div>
        <div class="stat-box">
          <div class="stat-value">${myProducts.length}</div>
          <div class="stat-label">Produits publiés (gratuit)</div>
        </div>
      </div>

      <div class="card card-gold">
        <strong>Publication de produits 100% gratuite</strong>
        <p class="muted" style="margin:4px 0 8px;">En tant que Partenaire, publiez autant de produits commerciaux que vous souhaitez dans « Publicité et Produits ».</p>
        <button id="btn-go-commerce" class="btn btn-navy" type="button">Publier un produit gratuitement</button>
      </div>

      <div class="card">
        <h3 class="section-title">Historique des commissions</h3>
        ${comms.length === 0 ? '<p class="muted">Atteignez 20 filleuls avec abonnement validé pour débloquer 7 000 FCFA.</p>' : comms.map((c) => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border);">
            <div>
              <strong>${esc(c.trancheLabel)}</strong>
              <div class="muted">${formatFcfa(c.amountFcfa)}</div>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <span class="tag ${c.status === "PAYEE" ? "tag-green" : "tag-blue"}">${esc(c.status)}</span>
              ${c.status === "ELIGIBLE" ? `<button class="btn btn-primary" style="min-height:40px;padding:6px 10px;font-size:12px;" data-req-payout="${esc(c.id)}" type="button">Demander</button>` : ""}
            </div>
          </div>
        `).join("")}
      </div>

      <div class="card">
        <h3 class="section-title">Mes filleuls (${refs.length})</h3>
        ${refs.length === 0 ? '<p class="muted">Partagez votre code pour parrainer vos premiers membres.</p>' : refs.map((r) => `
          <div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border);">
            <span>${esc(r.referredName)} (${esc(r.city)})</span>
            <span class="tag ${r.fraudFlagged ? "tag-red" : r.validated ? "tag-green" : "tag-orange"}">
              ${r.fraudFlagged ? "Bloqué antifraude" : r.validated ? "Validé" : "En attente"}
            </span>
          </div>
        `).join("")}
      </div>
    `;
  }

  function bindPartnerEvents(active) {
    const code = active.referralCode || ("PART-" + active.username.toUpperCase());
    document.getElementById("btn-part-chrome").onclick = () => shareToChannel("chrome", code);
    document.getElementById("btn-part-whatsapp").onclick = () => shareToChannel("whatsapp", code);
    document.getElementById("btn-part-facebook").onclick = () => shareToChannel("facebook", code);
    document.getElementById("btn-part-tiktok").onclick = () => shareToChannel("tiktok", code);
    document.getElementById("btn-share-ref").onclick = () => openShareHubModal(code);
    document.getElementById("btn-copy-ref").onclick = () => copyTextSafe(code, "Code copié : " + code);
    document.getElementById("btn-go-commerce").onclick = () => {
      currentTab = "commerce";
      render();
    };
    document.querySelectorAll("[data-req-payout]").forEach((btn) => {
      btn.onclick = () => {
        const c = state.commissions.find((x) => x.id === btn.getAttribute("data-req-payout"));
        if (c) {
          c.status = "DEMANDEE";
          saveState();
          showToast("Demande de versement enregistrée pour validation Admin.");
          render();
        }
      };
    });
  }

  function renderCommerceTab(active) {
    const canPublish = active.role === "PARTENAIRE" || active.role === "ADMIN";
    const filtered = state.products.filter((p) => {
      if (p.status !== "PUBLIE") return false;
      const q = commerceQuery.trim().toLowerCase();
      if (q && !(p.title + " " + p.description + " " + p.partnerName).toLowerCase().includes(q)) return false;
      if (commerceCity.trim() && !p.city.toLowerCase().includes(commerceCity.trim().toLowerCase())) return false;
      return true;
    });

    return `
      <div class="hero-card" style="padding:16px;">
        <div class="hero-kicker">Vitrine Commerciale</div>
        <h2 class="hero-title" style="font-size:19px;">PUBLICITÉ ET PRODUITS</h2>
        <p class="hero-sub">Découvrez les articles des partenaires ou publiez gratuitement avec un compte Partenaire.</p>
      </div>

      ${canPublish ? `
        <div class="card">
          <h3 class="section-title" style="margin-bottom:8px;">Publier un produit gratuitement</h3>
          <div class="form-grid-2">
            <div class="field">
              <label for="prod-title">Nom du produit</label>
              <input id="prod-title" class="input" type="text" placeholder="Ex : Huile raffinée 5L" />
            </div>
            <div class="field">
              <label for="prod-price">Prix (FCFA)</label>
              <input id="prod-price" class="input" type="number" placeholder="6500" />
            </div>
          </div>
          <div class="form-grid-2">
            <div class="field">
              <label for="prod-city">Ville</label>
              <input id="prod-city" class="input" type="text" value="${esc(active.city)}" />
            </div>
            <div class="field">
              <label for="prod-quartier">Quartier</label>
              <input id="prod-quartier" class="input" type="text" value="${esc(active.quartier)}" />
            </div>
          </div>
          <div class="field">
            <label for="prod-desc">Description</label>
            <textarea id="prod-desc" class="textarea" placeholder="Détails, quantité, livraison..."></textarea>
          </div>
          <div class="field">
            <label for="prod-photo">Photo du produit (optionnel)</label>
            <input id="prod-photo" class="input" type="file" accept="image/*" style="padding-top:10px;" />
          </div>
          <button id="btn-publish-prod" class="btn btn-gold btn-block" type="button">Publier gratuitement</button>
        </div>
      ` : ""}

      <div class="card">
        <div class="form-grid-2">
          <div class="field" style="margin-bottom:0;">
            <label for="c-q">Rechercher un produit</label>
            <input id="c-q" class="input" type="text" value="${esc(commerceQuery)}" placeholder="Riz, kit, téléphone..." />
          </div>
          <div class="field" style="margin-bottom:0;">
            <label for="c-city">Filtrer par ville</label>
            <input id="c-city" class="input" type="text" value="${esc(commerceCity)}" placeholder="Douala, Yaoundé..." />
          </div>
        </div>
      </div>

      ${filtered.length === 0 ? '<div class="card"><p class="muted" style="margin:0;">Aucun produit trouvé.</p></div>' : filtered.map((p) => `
        <div class="card">
          ${p.photoData ? `<div class="media-thumb"><img src="${p.photoData}" alt="${esc(p.title)}" /></div>` : ""}
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
            <div>
              <h3 style="margin:0 0 3px;font-size:16px;color:var(--gold-400);">${esc(p.title)}</h3>
              <div class="muted">Vendeur : ${esc(p.partnerName)} • ${esc(p.quartier)}, ${esc(p.city)}</div>
            </div>
            <span class="tag tag-gold">${formatFcfa(p.priceFcfa)}</span>
          </div>
          <p style="margin:8px 0;">${esc(p.description)}</p>
          <div class="btn-row">
            <button class="btn btn-primary" data-buy-prod="${esc(p.id)}" type="button">Commander / Contacter</button>
            <button class="btn btn-danger" data-report-user="${esc(p.partnerId)}" data-report-name="${esc(p.partnerName)}" type="button">Signaler</button>
            ${(p.partnerId === active.id || active.role === "ADMIN") ? `<button class="btn btn-outline" data-del-prod="${esc(p.id)}" type="button">Supprimer</button>` : ""}
          </div>
        </div>
      `).join("")}
    `;
  }

  function bindCommerceEvents(active) {
    document.getElementById("c-q").oninput = (e) => { commerceQuery = e.target.value; render(); };
    document.getElementById("c-city").oninput = (e) => { commerceCity = e.target.value; render(); };

    let uploadedPhoto = "";
    const photoInput = document.getElementById("prod-photo");
    if (photoInput) {
      photoInput.onchange = (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => { uploadedPhoto = String(reader.result || ""); };
        reader.readAsDataURL(file);
      };
    }

    const pubBtn = document.getElementById("btn-publish-prod");
    if (pubBtn) {
      pubBtn.onclick = () => {
        const title = document.getElementById("prod-title").value.trim();
        const priceFcfa = Number(document.getElementById("prod-price").value) || 0;
        const city = document.getElementById("prod-city").value.trim() || active.city;
        const quartier = document.getElementById("prod-quartier").value.trim() || active.quartier;
        const description = document.getElementById("prod-desc").value.trim();
        if (!title || priceFcfa <= 0) {
          showToast("Nom et prix valide requis.");
          return;
        }
        state.products.unshift({
          id: uid("prod"),
          partnerId: active.id,
          partnerName: active.fullName,
          title, description, priceFcfa,
          country: active.country,
          city, quartier,
          photoData: uploadedPhoto,
          status: "PUBLIE",
          createdAt: Date.now()
        });
        saveState();
        showToast("Produit publié gratuitement !");
        render();
      };
    }

    document.querySelectorAll("[data-buy-prod]").forEach((btn) => {
      btn.onclick = () => {
        if (active.role === "EMPLOYEUR_GRATUIT") {
          showPremiumModal();
          return;
        }
        const prod = state.products.find((p) => p.id === btn.getAttribute("data-buy-prod"));
        if (!prod) return;
        if (prod.partnerId === active.id) {
          showToast("C'est votre propre annonce produit.");
          return;
        }
        state.messages.push({
          id: uid("msg"),
          senderId: active.id,
          recipientId: prod.partnerId,
          body: `Bonjour ${prod.partnerName}, je souhaite commander votre produit : ${prod.title} (${formatFcfa(prod.priceFcfa)}).`,
          isRead: false,
          reported: false,
          createdAt: Date.now()
        });
        saveState();
        selectedChatPartnerId = prod.partnerId;
        currentTab = "messages";
        showToast("Demande envoyée au vendeur !");
        render();
      };
    });

    document.querySelectorAll("[data-del-prod]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.getAttribute("data-del-prod");
        state.products = state.products.filter((p) => p.id !== id);
        saveState();
        showToast("Produit supprimé.");
        render();
      };
    });
  }

  function renderMessagesTab(active) {
    const partnerIds = new Set();
    state.messages.forEach((m) => {
      if (m.senderId === active.id) partnerIds.add(m.recipientId);
      if (m.recipientId === active.id) partnerIds.add(m.senderId);
    });
    if (selectedChatPartnerId) partnerIds.add(selectedChatPartnerId);

    const contacts = Array.from(partnerIds)
      .map((id) => state.users.find((u) => u.id === id))
      .filter(Boolean);

    if (!selectedChatPartnerId && contacts.length > 0) {
      selectedChatPartnerId = contacts[0].id;
    }

    const activePeer = contacts.find((u) => u.id === selectedChatPartnerId) || null;
    const thread = activePeer
      ? state.messages.filter(
          (m) =>
            (m.senderId === active.id && m.recipientId === activePeer.id) ||
            (m.senderId === activePeer.id && m.recipientId === active.id)
        )
      : [];

    const myComplaints = state.complaints.filter((c) => c.reporterId === active.id);
    const blocked = activePeer ? isBlockedBetween(active.id, activePeer.id) : false;

    return `
      <div class="card">
        <h3 class="section-title" style="margin-bottom:8px;">Conversations</h3>
        <div class="chip-row">
          ${contacts.length === 0 ? '<span class="muted">Aucune conversation. Contactez un recruteur, un candidat ou un vendeur.</span>' : contacts.map((u) => `
            <button class="chip ${activePeer && activePeer.id === u.id ? "active" : ""}" data-select-chat="${esc(u.id)}" type="button">${esc(u.fullName)}</button>
          `).join("")}
        </div>
      </div>

      ${activePeer ? `
        <div class="card">
          <div class="section-header" style="margin-top:0;">
            <div>
              <strong>${esc(activePeer.fullName)}</strong>
              <div class="muted">${esc(ROLE_LABELS[activePeer.role] || activePeer.role)}</div>
            </div>
            <div style="display:flex;gap:6px;">
              <button id="btn-block-peer" class="btn btn-outline" style="min-height:40px;padding:6px 10px;font-size:12px;" type="button">${blocked ? "Débloquer" : "Bloquer"}</button>
              <button class="btn btn-danger" style="min-height:40px;padding:6px 10px;font-size:12px;" data-report-user="${esc(activePeer.id)}" data-report-name="${esc(activePeer.fullName)}" type="button">Plainte</button>
            </div>
          </div>

          <div style="max-height:280px;overflow-y:auto;padding:8px 0;">
            ${thread.length === 0 ? '<p class="muted">Démarrez la discussion...</p>' : thread.map((m) => `
              <div class="chat-bubble ${m.senderId === active.id ? "chat-me" : "chat-them"}">
                ${esc(m.body)}
              </div>
            `).join("")}
          </div>

          ${blocked ? '<p class="tag tag-red">Conversation bloquée</p>' : `
            <div style="display:flex;gap:8px;margin-top:8px;">
              <input id="chat-input" class="input" type="text" placeholder="Votre message..." />
              <button id="chat-send" class="btn btn-primary" type="button">Envoyer</button>
            </div>
          `}
        </div>
      ` : ""}

      <div class="card">
        <h3 class="section-title" style="margin-bottom:8px;">Mes signalements &amp; plaintes (${myComplaints.length})</h3>
        ${myComplaints.length === 0 ? '<p class="muted" style="margin:0;">Aucun signalement déposé.</p>' : myComplaints.map((c) => `
          <div style="padding:8px 0;border-bottom:1px solid var(--border);">
            <div style="display:flex;justify-content:space-between;">
              <strong>${esc(c.targetName)} — ${esc(c.reason)}</strong>
              <span class="tag ${c.status === "ENQUETE_AUTOMATIQUE" ? "tag-red" : "tag-orange"}">${esc(c.status)}</span>
            </div>
            <div class="muted">${esc(c.description)}</div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function bindMessagesEvents(active) {
    if (selectedChatPartnerId) {
      state.messages.forEach((m) => {
        if (m.senderId === selectedChatPartnerId && m.recipientId === active.id) m.isRead = true;
      });
      saveState();
    }
    document.querySelectorAll("[data-select-chat]").forEach((btn) => {
      btn.onclick = () => {
        selectedChatPartnerId = btn.getAttribute("data-select-chat");
        render();
      };
    });
    const blockBtn = document.getElementById("btn-block-peer");
    if (blockBtn && selectedChatPartnerId) {
      blockBtn.onclick = () => {
        if (isBlockedBetween(active.id, selectedChatPartnerId)) {
          state.blockedPairs = state.blockedPairs.filter(
            (b) => !(b.blockerId === active.id && b.blockedId === selectedChatPartnerId)
          );
        } else {
          state.blockedPairs.push({ blockerId: active.id, blockedId: selectedChatPartnerId });
        }
        saveState();
        render();
      };
    }
    const sendBtn = document.getElementById("chat-send");
    if (sendBtn && selectedChatPartnerId) {
      sendBtn.onclick = () => {
        const input = document.getElementById("chat-input");
        const body = input.value.trim();
        if (!body) return;
        if (active.role === "EMPLOYEUR_GRATUIT" && !canFreeEmployerContact(active.id, selectedChatPartnerId)) {
          showPremiumModal();
          return;
        }
        state.messages.push({
          id: uid("msg"),
          senderId: active.id,
          recipientId: selectedChatPartnerId,
          body,
          isRead: false,
          reported: false,
          createdAt: Date.now()
        });
        saveState();
        render();
      };
    }
  }

  function renderProfileTab(active) {
    const initials = (active.fullName || "LA").split(" ").map((x) => x[0]).join("").slice(0, 2).toUpperCase();
    const isFree = active.role === "EMPLOYEUR_GRATUIT";
    const tariffLabel = active.role === "ADMIN"
      ? "Gratuit à vie (Propriétaire)"
      : isFree
      ? "Gratuit (0 FCFA)"
      : `${formatFcfa(state.settings.subscriptionPriceFcfa)} / ${state.settings.subscriptionDurationMonths} mois (Démo locale)`;

    return `
      <div class="card card-navy">
        <div style="display:flex;align-items:center;gap:12px;">
          <div class="avatar">
            ${active.photoData ? `<img src="${active.photoData}" alt="${esc(active.fullName)}" />` : initials}
          </div>
          <div style="min-width:0;">
            <h2 style="margin:0;font-size:18px;">${esc(active.fullName)}</h2>
            <div style="color:var(--gold-400);font-size:13px;font-weight:700;">${esc(ROLE_LABELS[active.role] || active.role)}</div>
            <div style="font-size:12px;opacity:0.85;">${esc(active.quartier)}, ${esc(active.city)} (${esc(active.country)})</div>
          </div>
        </div>
      </div>

      <div class="card card-gold">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <div>
            <strong>Paiement / Dépôt &amp; Abonnement</strong>
            <div class="muted">${esc(tariffLabel)} ${active.subscriptionActive ? `• Actif jusqu'au ${formatDate(active.subscriptionExpiry)}` : "• En attente de dépôt"}</div>
          </div>
          <span class="tag ${active.subscriptionActive || isFree || active.role === "ADMIN" ? "tag-green" : "tag-orange"}">
            ${active.role === "ADMIN" ? "Propriétaire" : isFree ? "Gratuit" : active.subscriptionActive ? "Actif" : "En attente"}
          </span>
        </div>
        ${renderDepositNumbersHtml()}
        <p class="muted" style="font-size:12px;margin:4px 0 8px;">
          <strong>Employeur gratuit</strong> : 0 FCFA (aucun dépôt requis). <strong>Chercheur</strong>, <strong>Employeur Premium (payant)</strong> et <strong>Partenaire</strong> : ${esc(formatFcfa(state.settings.subscriptionPriceFcfa))} / ${state.settings.subscriptionDurationMonths} mois.
        </p>
        <div class="btn-row">
          <button id="btn-open-deposit" class="btn btn-gold" type="button">${isFree ? "Passer Premium (Dépôt)" : "Faire un dépôt / Activer"}</button>
          <button id="btn-renew-demo" class="btn btn-outline" type="button">${isFree ? "Tester Premium (Démo)" : "Activer 12 mois (Démo)"}</button>
        </div>
      </div>

      <div class="card">
        <h3 class="section-title" style="margin-bottom:10px;">Mon Profil &amp; CV</h3>
        <div class="field">
          <label for="prof-photo">Photo de profil</label>
          <input id="prof-photo" class="input" type="file" accept="image/*" style="padding-top:10px;" />
        </div>
        <div class="form-grid-2">
          <div class="field">
            <label for="prof-name">Nom complet</label>
            <input id="prof-name" class="input" type="text" value="${esc(active.fullName)}" />
          </div>
          <div class="field">
            <label for="prof-phone">Téléphone</label>
            <input id="prof-phone" class="input" type="text" value="${esc(active.phone)}" />
          </div>
        </div>
        <div class="form-grid-2">
          <div class="field">
            <label for="prof-city">Ville</label>
            <input id="prof-city" class="input" type="text" value="${esc(active.city)}" />
          </div>
          <div class="field">
            <label for="prof-quartier">Quartier</label>
            <input id="prof-quartier" class="input" type="text" value="${esc(active.quartier)}" />
          </div>
        </div>
        <div class="field">
          <label for="prof-skills">Compétences</label>
          <input id="prof-skills" class="input" type="text" value="${esc(active.skills)}" placeholder="Vente, Cuisine, Couture, Livraison..." />
        </div>
        <div class="field">
          <label for="prof-diplomas">Diplômes (facultatif)</label>
          <input id="prof-diplomas" class="input" type="text" value="${esc(active.diplomas)}" placeholder="Optionnel — laissez vide si sans diplôme" />
        </div>
        <div class="field">
          <label for="prof-exp">Expériences professionnelles</label>
          <textarea id="prof-exp" class="textarea">${esc(active.experiences)}</textarea>
        </div>
        <div class="field">
          <label for="prof-bio">Présentation / Bio</label>
          <textarea id="prof-bio" class="textarea">${esc(active.bio)}</textarea>
        </div>
        <div class="btn-row">
          <button id="btn-save-profile" class="btn btn-primary" type="button">Enregistrer le profil</button>
          <button id="btn-export-cv" class="btn btn-gold" type="button">Aperçu &amp; CV PDF</button>
        </div>
      </div>

      <div class="card">
        <div class="btn-row" style="margin-top:0;">
          <button id="btn-logout" class="btn btn-danger" type="button">Se déconnecter</button>
          <button id="btn-reset-demo" class="btn btn-outline" type="button">Réinitialiser données démo</button>
        </div>
      </div>
    `;
  }

  function bindProfileEvents(active) {
    document.getElementById("prof-photo").onchange = (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const real = getLoggedUser();
        if (real) {
          real.photoData = String(reader.result || "");
          saveState();
          showToast("Photo de profil mise à jour !");
          render();
        }
      };
      reader.readAsDataURL(file);
    };

    bindCopyDepositButtons(document.getElementById("main-content"));
    const openDepBtn = document.getElementById("btn-open-deposit");
    if (openDepBtn) {
      openDepBtn.onclick = () => openDepositModal(active, active.role === "EMPLOYEUR_GRATUIT" ? "EMPLOYEUR_PREMIUM" : active.role);
    }

    document.getElementById("btn-renew-demo").onclick = () => {
      const real = getLoggedUser();
      if (!real) return;
      if (real.role === "EMPLOYEUR_GRATUIT") {
        real.role = "EMPLOYEUR_PREMIUM";
      }
      if (real.username === "zeh" && zehPreviewRole === "EMPLOYEUR_GRATUIT") {
        zehPreviewRole = "EMPLOYEUR_PREMIUM";
      }
      real.subscriptionActive = true;
      real.subscriptionExpiry = Date.now() + 365 * 24 * 60 * 60 * 1000;
      saveState();
      showToast("Abonnement activé pour 12 mois (démo locale) !");
      render();
    };

    document.getElementById("btn-save-profile").onclick = () => {
      const real = getLoggedUser();
      if (!real) return;
      real.fullName = document.getElementById("prof-name").value.trim() || real.fullName;
      real.phone = document.getElementById("prof-phone").value.trim();
      real.city = document.getElementById("prof-city").value.trim();
      real.quartier = document.getElementById("prof-quartier").value.trim();
      real.skills = document.getElementById("prof-skills").value.trim();
      real.diplomas = document.getElementById("prof-diplomas").value.trim();
      real.experiences = document.getElementById("prof-exp").value.trim();
      real.bio = document.getElementById("prof-bio").value.trim();
      saveState();
      showToast("Profil enregistré !");
      render();
    };

    document.getElementById("btn-export-cv").onclick = () => {
      openCvPreviewModal(active);
    };

    document.getElementById("btn-logout").onclick = () => {
      currentUserId = null;
      zehPreviewRole = null;
      authMode = "login";
      render();
    };

    document.getElementById("btn-reset-demo").onclick = () => {
      state = createInitialState();
      saveState();
      currentUserId = "u-owner-zeh";
      zehPreviewRole = null;
      currentTab = "admin";
      showToast("Données démo réinitialisées !");
      render();
    };
  }

  function renderAdminTab(active) {
    const openComplaints = state.complaints.filter((c) => c.status !== "RESOLUE");
    return `
      <div class="hero-card" style="padding:16px;">
        <div class="hero-kicker">Espace Propriétaire / Administrateur</div>
        <h2 class="hero-title" style="font-size:19px;">Contrôle total LA LA LA JOB</h2>
        <p class="hero-sub">Gestion des membres, badges, annonces, commissions et paramètres en direct.</p>
      </div>

      ${active.username === "zeh" ? `
        <div class="card card-gold">
          <h3 class="section-title" style="margin-bottom:6px;">Explorer les 4 espaces en 1 clic</h3>
          <p class="muted" style="margin:0 0 8px;">Basculez vers n'importe quel espace pour tester toutes les fonctionnalités :</p>
          <div class="btn-row" style="margin-top:0;">
            <button class="btn btn-primary" data-jump-role="CHERCHEUR" type="button">Espace Chercheur</button>
            <button class="btn btn-outline" data-jump-role="EMPLOYEUR_GRATUIT" type="button">Employeur gratuit</button>
            <button class="btn btn-navy" data-jump-role="EMPLOYEUR_PREMIUM" type="button">Employeur Premium</button>
            <button class="btn btn-gold" data-jump-role="PARTENAIRE" type="button">Espace Partenaire</button>
          </div>
        </div>
      ` : ""}

      <div class="stats-grid">
        <div class="stat-box"><div class="stat-value">${state.users.length}</div><div class="stat-label">Membres inscrits</div></div>
        <div class="stat-box"><div class="stat-value">${state.jobs.length}</div><div class="stat-label">Offres d'emploi</div></div>
        <div class="stat-box"><div class="stat-value">${state.products.length}</div><div class="stat-label">Produits publiés</div></div>
        <div class="stat-box"><div class="stat-value">${openComplaints.length}</div><div class="stat-label">Plaintes ouvertes</div></div>
      </div>

      <div class="card">
        <h3 class="section-title" style="margin-bottom:8px;">Paramètres &amp; Tarifs (Mise à jour instantanée)</h3>
        <div class="form-grid-2">
          <div class="field">
            <label for="adm-price">Tarif annuel (FCFA)</label>
            <input id="adm-price" class="input" type="number" value="${state.settings.subscriptionPriceFcfa}" />
          </div>
          <div class="field">
            <label for="adm-reward">Prime parrainage (FCFA)</label>
            <input id="adm-reward" class="input" type="number" value="${state.settings.referralRewardFcfa}" />
          </div>
        </div>
        <div class="field">
          <label for="adm-welcome">Message automatique d'inscription</label>
          <textarea id="adm-welcome" class="textarea">${esc(state.settings.welcomeMessage)}</textarea>
        </div>
        <div class="field">
          <label for="adm-premium">Message blocage Employeur gratuit</label>
          <textarea id="adm-premium" class="textarea">${esc(state.settings.premiumPrompt)}</textarea>
        </div>
        <div class="form-grid-2">
          <div class="field">
            <label for="adm-dep1">Numéro de dépôt 1</label>
            <input id="adm-dep1" class="input" type="tel" value="${esc(state.settings.depositNumber1 || "690779653")}" />
          </div>
          <div class="field">
            <label for="adm-dep2">Numéro de dépôt 2</label>
            <input id="adm-dep2" class="input" type="tel" value="${esc(state.settings.depositNumber2 || "651839711")}" />
          </div>
        </div>
        <div class="field">
          <label for="adm-public-url">Lien web public (Google Chrome, WhatsApp, Facebook, TikTok)</label>
          <input id="adm-public-url" class="input" type="url" placeholder="https://votre-domaine.com" value="${esc(state.settings.publicAppUrl || "")}" />
        </div>
        <button id="btn-adm-save-settings" class="btn btn-primary btn-block" type="button">Appliquer les paramètres</button>
      </div>

      <div class="card card-gold">
        <h3 class="section-title" style="margin-bottom:8px;">Demandes de Paiement / Dépôt (${(state.deposits || []).length})</h3>
        ${(state.deposits || []).length === 0 ? '<p class="muted" style="margin:0;">Aucune demande de dépôt en attente. Numéros officiels actifs : <strong>' + esc(getDepositNumbers().join(" et ")) + '</strong>.</p>' : (state.deposits || []).map((d) => `
          <div style="padding:10px 0;border-bottom:1px solid var(--border);">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div>
                <strong>${esc(d.userName)}</strong> (@${esc(d.username)}) — ${esc(ROLE_LABELS[d.targetRole] || d.targetRole)}
                <div class="muted">${esc(formatFcfa(d.amountFcfa))} vers <strong>${esc(d.depositNumber)}</strong> • Envoyé par ${esc(d.senderPhone)} • Réf : ${esc(d.reference)}</div>
                ${d.note ? `<div class="muted" style="font-size:12px;">Note : ${esc(d.note)}</div>` : ""}
              </div>
              <span class="tag ${d.status === "VALIDE" ? "tag-green" : d.status === "REFUSE" ? "tag-red" : "tag-orange"}">${d.status === "VALIDE" ? "VALIDÉ" : d.status === "REFUSE" ? "REFUSÉ" : "EN ATTENTE"}</span>
            </div>
            ${d.status === "EN_ATTENTE" ? `
              <div class="btn-row">
                <button class="btn btn-success" style="min-height:44px;padding:6px 12px;font-size:12px;" data-adm-approve-dep="${esc(d.id)}" type="button">Valider &amp; Activer</button>
                <button class="btn btn-danger" style="min-height:44px;padding:6px 12px;font-size:12px;" data-adm-reject-dep="${esc(d.id)}" type="button">Refuser</button>
              </div>
            ` : ""}
          </div>
        `).join("")}
      </div>

      <div class="card">
        <h3 class="section-title" style="margin-bottom:8px;">Envoyer une notification globale</h3>
        <div class="field">
          <label for="adm-notif-title">Titre</label>
          <input id="adm-notif-title" class="input" type="text" placeholder="Annonce importante" />
        </div>
        <div class="field">
          <label for="adm-notif-body">Message</label>
          <textarea id="adm-notif-body" class="textarea" placeholder="Message envoyé à tous les membres..."></textarea>
        </div>
        <button id="btn-adm-send-notif" class="btn btn-gold btn-block" type="button">Diffuser la notification</button>
      </div>

      <div class="card">
        <h3 class="section-title" style="margin-bottom:8px;">Membres &amp; Vérification</h3>
        ${state.users.map((u) => `
          <div style="padding:10px 0;border-bottom:1px solid var(--border);">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div>
                <strong>${esc(u.fullName)}</strong> (${esc(u.username)})
                <div class="muted">${esc(ROLE_LABELS[u.role] || u.role)} • ${esc(u.city)}</div>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                ${u.underInvestigation ? '<span class="tag tag-red">Sous enquête</span>' : ""}
                ${u.verifiedRecruiter ? '<span class="tag tag-green">Vérifié</span>' : ""}
                ${u.suspended ? '<span class="tag tag-red">Suspendu</span>' : ""}
              </div>
            </div>
            ${u.id !== active.id ? `
              <div class="btn-row">
                <button class="btn btn-outline" style="min-height:40px;padding:6px 10px;font-size:12px;" data-adm-verify="${esc(u.id)}" type="button">${u.verifiedRecruiter ? "Retirer badge" : "Vérifier recruteur"}</button>
                <button class="btn btn-outline" style="min-height:40px;padding:6px 10px;font-size:12px;" data-adm-suspend="${esc(u.id)}" type="button">${u.suspended ? "Réactiver" : "Suspendre"}</button>
                <button class="btn btn-danger" style="min-height:40px;padding:6px 10px;font-size:12px;" data-adm-delete="${esc(u.id)}" type="button">Supprimer</button>
              </div>
            ` : ""}
          </div>
        `).join("")}
      </div>

      <div class="card">
        <h3 class="section-title" style="margin-bottom:8px;">Commissions Partenaires (${state.commissions.length})</h3>
        ${state.commissions.map((c) => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border);gap:8px;">
            <div>
              <strong>${esc(c.partnerName)}</strong>
              <div class="muted">${esc(c.trancheLabel)} — ${formatFcfa(c.amountFcfa)}</div>
            </div>
            ${c.status === "PAYEE" ? '<span class="tag tag-green">PAYÉE</span>' : `
              <button class="btn btn-success" style="min-height:40px;padding:6px 10px;font-size:12px;" data-adm-pay-comm="${esc(c.id)}" type="button">Valider paiement</button>
            `}
          </div>
        `).join("")}
      </div>

      <div class="card">
        <h3 class="section-title" style="margin-bottom:8px;">Plaintes &amp; Enquêtes (${state.complaints.length})</h3>
        ${state.complaints.length === 0 ? '<p class="muted" style="margin:0;">Aucune plainte enregistrée.</p>' : state.complaints.map((c) => `
          <div style="padding:8px 0;border-bottom:1px solid var(--border);">
            <strong>${esc(c.targetName)} — ${esc(c.reason)}</strong>
            <div class="muted">${esc(c.description)}</div>
            <div class="btn-row">
              <span class="tag ${c.status === "ENQUETE_AUTOMATIQUE" ? "tag-red" : c.status === "RESOLUE" ? "tag-green" : "tag-orange"}">${esc(c.status)}</span>
              ${c.status !== "RESOLUE" ? `<button class="btn btn-primary" style="min-height:40px;padding:6px 10px;font-size:12px;" data-adm-resolve="${esc(c.id)}" type="button">Marquer résolue</button>` : ""}
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function bindAdminEvents() {
    document.getElementById("btn-adm-save-settings").onclick = () => {
      state.settings.subscriptionPriceFcfa = Number(document.getElementById("adm-price").value) || 1800;
      state.settings.referralRewardFcfa = Number(document.getElementById("adm-reward").value) || 7000;
      state.settings.welcomeMessage = document.getElementById("adm-welcome").value.trim() || state.settings.welcomeMessage;
      state.settings.premiumPrompt = document.getElementById("adm-premium").value.trim() || state.settings.premiumPrompt;
      state.settings.depositNumber1 = document.getElementById("adm-dep1").value.trim() || "690779653";
      state.settings.depositNumber2 = document.getElementById("adm-dep2").value.trim() || "651839711";
      const rawUrl = document.getElementById("adm-public-url").value.trim();
      state.settings.publicAppUrl = rawUrl ? (normalizePublicUrl(rawUrl) || state.settings.publicAppUrl) : "";
      saveState();
      showToast("Paramètres et numéros de dépôt mis à jour !");
      render();
    };
    document.getElementById("btn-adm-send-notif").onclick = () => {
      const title = document.getElementById("adm-notif-title").value.trim();
      const body = document.getElementById("adm-notif-body").value.trim();
      if (!title || !body) {
        showToast("Titre et message requis.");
        return;
      }
      state.notifications.unshift({ id: uid("notif"), userId: "ALL", title, body, isRead: false, createdAt: Date.now() });
      saveState();
      showToast("Notification diffusée !");
      render();
    };
    document.querySelectorAll("[data-adm-verify]").forEach((btn) => {
      btn.onclick = () => {
        const u = state.users.find((x) => x.id === btn.getAttribute("data-adm-verify"));
        if (u) { u.verifiedRecruiter = !u.verifiedRecruiter; saveState(); render(); }
      };
    });
    document.querySelectorAll("[data-adm-suspend]").forEach((btn) => {
      btn.onclick = () => {
        const u = state.users.find((x) => x.id === btn.getAttribute("data-adm-suspend"));
        if (u) { u.suspended = !u.suspended; saveState(); render(); }
      };
    });
    document.querySelectorAll("[data-adm-delete]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.getAttribute("data-adm-delete");
        state.users = state.users.filter((x) => x.id !== id);
        saveState();
        showToast("Compte supprimé.");
        render();
      };
    });
    document.querySelectorAll("[data-adm-pay-comm]").forEach((btn) => {
      btn.onclick = () => {
        const c = state.commissions.find((x) => x.id === btn.getAttribute("data-adm-pay-comm"));
        if (c) { c.status = "PAYEE"; saveState(); showToast("Commission validée !"); render(); }
      };
    });
    document.querySelectorAll("[data-jump-role]").forEach((btn) => {
      btn.onclick = () => {
        const r = btn.getAttribute("data-jump-role");
        zehPreviewRole = r;
        currentTab = getTabsForRole(r)[0].id;
        render();
      };
    });
    document.querySelectorAll("[data-adm-approve-dep]").forEach((btn) => {
      btn.onclick = () => {
        const dep = (state.deposits || []).find((x) => x.id === btn.getAttribute("data-adm-approve-dep"));
        if (!dep) return;
        dep.status = "VALIDE";
        dep.validatedAt = Date.now();
        const u = state.users.find((x) => x.id === dep.userId);
        if (u) {
          if (dep.targetRole === "EMPLOYEUR_PREMIUM" && u.role === "EMPLOYEUR_GRATUIT") {
            u.role = "EMPLOYEUR_PREMIUM";
          } else if (dep.targetRole === "PARTENAIRE") {
            u.role = "PARTENAIRE";
            if (!u.referralCode) u.referralCode = "PART-" + u.username.toUpperCase().slice(0, 6);
          } else if (dep.targetRole === "CHERCHEUR") {
            u.role = "CHERCHEUR";
          }
          u.subscriptionActive = true;
          u.subscriptionExpiry = Date.now() + Number(state.settings.subscriptionDurationMonths || 12) * 30 * 24 * 60 * 60 * 1000;
          const refRow = state.referrals.find((r) => r.referredUserId === u.id && !r.validated);
          if (refRow) {
            refRow.validated = true;
            const partner = state.users.find((p) => p.id === refRow.partnerId);
            if (partner) {
              const validCount = state.referrals.filter((r) => r.partnerId === partner.id && r.validated && !r.fraudFlagged).length;
              const tranchesEarned = Math.floor(validCount / state.settings.referralThreshold);
              const existingTranches = state.commissions.filter((c) => c.partnerId === partner.id).length;
              if (tranchesEarned > existingTranches) {
                state.commissions.unshift({
                  id: uid("comm"),
                  partnerId: partner.id,
                  partnerName: partner.fullName,
                  trancheLabel: `Tranche #${tranchesEarned} (${state.settings.referralThreshold} abonnements validés)`,
                  amountFcfa: state.settings.referralRewardFcfa,
                  status: "ELIGIBLE",
                  createdAt: Date.now()
                });
              }
            }
          }
          state.notifications.unshift({
            id: uid("notif"),
            userId: u.id,
            title: "Dépôt validé — Compte activé !",
            body: `Votre dépôt (${formatFcfa(dep.amountFcfa)}, Réf : ${dep.reference}) a été validé. Votre compte ${ROLE_LABELS[u.role] || u.role} est actif.`,
            isRead: false,
            createdAt: Date.now()
          });
        }
        saveState();
        showToast("Dépôt validé et compte activé !");
        render();
      };
    });
    document.querySelectorAll("[data-adm-reject-dep]").forEach((btn) => {
      btn.onclick = () => {
        const dep = (state.deposits || []).find((x) => x.id === btn.getAttribute("data-adm-reject-dep"));
        if (!dep) return;
        dep.status = "REFUSE";
        state.notifications.unshift({
          id: uid("notif"),
          userId: dep.userId,
          title: "Dépôt non validé",
          body: `Votre demande (Réf : ${dep.reference}) n'a pas pu être confirmée. Vérifiez la référence et contactez le propriétaire.`,
          isRead: false,
          createdAt: Date.now()
        });
        saveState();
        showToast("Demande de dépôt refusée.");
        render();
      };
    });
    document.querySelectorAll("[data-adm-resolve]").forEach((btn) => {
      btn.onclick = () => {
        const c = state.complaints.find((x) => x.id === btn.getAttribute("data-adm-resolve"));
        if (c) { c.status = "RESOLUE"; saveState(); showToast("Plainte clôturée."); render(); }
      };
    });
  }

  function render() {
    const activeEl = document.activeElement;
    const focusId = activeEl && activeEl.id && (activeEl.tagName === "INPUT" || activeEl.tagName === "TEXTAREA")
      ? activeEl.id
      : null;
    const selStart = focusId && typeof activeEl.selectionStart === "number" ? activeEl.selectionStart : null;
    const selEnd = focusId && typeof activeEl.selectionEnd === "number" ? activeEl.selectionEnd : null;

    const active = getActiveUser();
    if (!active) {
      renderAuthScreen();
      return;
    }

    const main = document.getElementById("main-content");
    main.classList.remove("auth-mode");
    document.getElementById("app-header").classList.remove("hidden");
    document.getElementById("bottom-nav").classList.remove("hidden");

    const tabs = getTabsForRole(active.role);
    if (!tabs.some((t) => t.id === currentTab)) {
      currentTab = tabs[0].id;
    }
    const activeTabObj = tabs.find((t) => t.id === currentTab) || tabs[0];
    document.getElementById("header-subtitle").textContent = `${activeTabObj.label} • ${ROLE_LABELS[active.role]}`;

    // Demo switcher bar for zeh
    const roleBar = document.getElementById("demo-role-bar");
    const realUser = getLoggedUser();
    if (realUser && realUser.username === "zeh") {
      roleBar.classList.remove("hidden");
      const previewRoles = ["ADMIN", "CHERCHEUR", "EMPLOYEUR_GRATUIT", "EMPLOYEUR_PREMIUM", "PARTENAIRE"];
      roleBar.innerHTML = previewRoles.map((r) => `
        <button class="demo-role-pill ${active.role === r ? "active" : ""}" data-preview-role="${r}" type="button">
          ${esc(ROLE_LABELS[r])}
        </button>
      `).join("");
      roleBar.querySelectorAll("[data-preview-role]").forEach((btn) => {
        btn.onclick = () => {
          const r = btn.getAttribute("data-preview-role");
          zehPreviewRole = r === realUser.role ? null : r;
          currentTab = getTabsForRole(r)[0].id;
          render();
        };
      });
    } else {
      roleBar.classList.add("hidden");
    }

    updateInAppBrowserBar();

    // Notifications & Share buttons
    const shareHeaderBtn = document.getElementById("btn-share-app");
    if (shareHeaderBtn) {
      shareHeaderBtn.onclick = () => openShareHubModal(active.referralCode || "");
    }
    const unreadNotifs = state.notifications.filter((n) => (n.userId === "ALL" || n.userId === active.id) && !n.isRead).length;
    const badgeEl = document.getElementById("notif-badge");
    badgeEl.textContent = String(unreadNotifs);
    badgeEl.classList.toggle("hidden", unreadNotifs === 0);
    document.getElementById("btn-notifications").onclick = openNotificationsModal;

    // Render active tab
    if (currentTab === "jobs") main.innerHTML = renderJobsTab(active);
    else if (currentTab === "applications") main.innerHTML = renderApplicationsTab(active);
    else if (currentTab === "recruiter_jobs") main.innerHTML = renderRecruiterJobsTab(active);
    else if (currentTab === "recruiter_applicants") main.innerHTML = renderRecruiterApplicantsTab(active);
    else if (currentTab === "partner") main.innerHTML = renderPartnerTab(active);
    else if (currentTab === "commerce") main.innerHTML = renderCommerceTab(active);
    else if (currentTab === "messages") main.innerHTML = renderMessagesTab(active);
    else if (currentTab === "profile") main.innerHTML = renderProfileTab(active);
    else if (currentTab === "admin") main.innerHTML = renderAdminTab(active);

    // Bottom Navigation
    const unreadMsgs = state.messages.filter((m) => m.recipientId === active.id && !m.isRead).length;
    const navEl = document.getElementById("bottom-nav");
    navEl.innerHTML = tabs.map((t) => `
      <button class="nav-item ${currentTab === t.id ? "active" : ""}" data-nav-tab="${t.id}" type="button">
        ${svgIcon(t.icon)}
        <span>${esc(t.label)}</span>
        ${t.id === "messages" && unreadMsgs > 0 ? `<span class="nav-badge">${unreadMsgs}</span>` : ""}
      </button>
    `).join("");
    navEl.querySelectorAll("[data-nav-tab]").forEach((btn) => {
      btn.onclick = () => {
        currentTab = btn.getAttribute("data-nav-tab");
        render();
      };
    });

    // Global card actions
    document.querySelectorAll("[data-contact-user]").forEach((btn) => {
      btn.onclick = () => startConversationWith(btn.getAttribute("data-contact-user"));
    });
    document.querySelectorAll("[data-report-user]").forEach((btn) => {
      btn.onclick = () => openComplaintModal(btn.getAttribute("data-report-user"), btn.getAttribute("data-report-name"));
    });
    document.querySelectorAll("[data-review-user]").forEach((btn) => {
      btn.onclick = () => openReviewModal(btn.getAttribute("data-review-user"), btn.getAttribute("data-review-name"));
    });

    // Tab-specific bindings
    if (currentTab === "jobs") bindJobsTabEvents(active);
    else if (currentTab === "recruiter_jobs") bindRecruiterJobsEvents(active);
    else if (currentTab === "recruiter_applicants") bindRecruiterApplicantsEvents();
    else if (currentTab === "partner") bindPartnerEvents(active);
    else if (currentTab === "commerce") bindCommerceEvents(active);
    else if (currentTab === "messages") bindMessagesEvents(active);
    else if (currentTab === "profile") bindProfileEvents(active);
    else if (currentTab === "admin") bindAdminEvents();

    if (focusId) {
      const nextEl = document.getElementById(focusId);
      if (nextEl) {
        nextEl.focus();
        if (selStart !== null && selEnd !== null && typeof nextEl.setSelectionRange === "function") {
          try { nextEl.setSelectionRange(selStart, selEnd); } catch (_) {}
        }
      }
    }
  }

  window.handleAndroidBack = function () {
    const overlay = document.getElementById("modal-overlay");
    if (!overlay.classList.contains("hidden")) {
      closeModal();
      return true;
    }
    const active = getActiveUser();
    if (active) {
      const homeTab = getTabsForRole(active.role)[0].id;
      if (currentTab !== homeTab) {
        currentTab = homeTab;
        render();
        return true;
      }
    }
    return false;
  };

  render();
})();
