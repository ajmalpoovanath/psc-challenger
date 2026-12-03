(() => {
  // Exam names and destinations from the official Challenger exam directory.
  const exams = [
    ["Assistant Jailor", "assistant-jailor-notification"],
    ["Khadi Board LDC", "khadhi-board-ldc"],
    ["High Court Assistant", "kerala-high-court-assistant-2026"],
    ["Inspecting Assistant (Legal Metrology)", "inspecting-assistant"],
    ["Degree Prelims 2026 - Malayalam", "degree-prelims-2026"],
    ["Female Assistant Prison Officer", "female-assistant-prison-officer"],
    ["CSEB Junior Clerk/Cashier", "cseb-junior-clerk-cashier"],
    ["Excise Inspector", "excise-inspector"],
    ["Kerala Administrative Tribunal Assistant", "kerala-administrative-tribunal-assistant"],
    ["Secretariat Asst Prelims - English", "secretariat-assistant-english"],
    ["Assistant Salesman Mains", "assistant-salesman"],
    ["HSA English", "hsa-english"],
    ["Company Board Assistant - Mains", "company-board-assistant-mains-exam-date"],
    ["HSA Natural Science", "hsa-natural-science"],
    ["HSA Malayalam", "hsa-malayalam"],
    ["Degree Prelims 2026 - English", "degree-prelims-2026-english"],
    ["Devaswom LDC", "devaswom-ldc"],
    ["Confidential Assistant", "confidential-assistant-exam-date-2026"],
    ["Store Keeper", "store-keeper"],
    ["RRB - NTPC", "rrb-ntpc"],
    ["Devaswom Room Boy", "devaswom-board--room-boy"],
    ["Civil Excise Officer", "civil-excise-officer"],
    ["Travancore Devaswom LDC", "travancore-ldc"],
    ["Police Driver", "police-driver"],
    ["Beat Forest Officer", "beat-forest-officer"],
    ["KTET- III English", "ktet-3-english"],
    ["KTET -  I", "ktet-1"],
    ["Company Board Asst - Prelims", "company-board-assistant"],
    ["Overseer", "kerala-psc-overseer-exam"],
    ["Civil Excise Driver", "civil-excise-driver"],
    ["Degree Mains", "degree-mains"],
    ["Secretariat Office Attendant - Prelims", "secretariat-office-attendant"],
    ["LD Typist", "ld-typist"],
    ["High Court Office Attendant", "high-court-office-attendant"],
    ["HSA Mathematics", "hsa-mathematics"],
    ["University Computer Assistant", "university-computer-assistant-2026"],
    ["SSC - CGL", "ssc-cgl-2026"],
    ["Kerala Bank - Office Attendant", "kerala-bank-office-attendant"],
    ["10th Mains", "10th-mains"],
    ["LGS", "lgs-2026"],
    ["Secretariat OA Mains", "secretariat-oa"],
    ["Peon", "kerala-psc-peon"],
    ["SSC - CHSL", "ssc-chsl"],
    ["SSC GD", "ssc-gd"],
    ["KTET- III Natural Science", "ktet-3-natural-science"],
    ["Sub Inspector of Police", "sub-inspector-of-police"],
    ["Computer Assistant Grade II", "computer-assistant-grade-ii"],
    ["Village Field Assistant", "village-field-assistant"],
    ["Assistant Prison Officer cum Driver", "asst-prison-officer-cum-driver-2025"],
    ["Assistant Salesman (Supplyco) Mains", "hantex-salesman-saleswoman"],
    ["HSA Physical Science", "hsa-physical-science"],
    ["Bevco LDC", "bevco-ldc"],
    ["KTET- III Physical Science", "ktet-3-physical-science"],
    ["KTET- III Malayalam", "ktet-3-malayalam"],
    ["Assistant Time Keeper", "assistant-time-keeper"],
    ["Storeman", "storeman"],
    ["10th Prelims - 2026", "10th-preliminary"],
    ["Welfare Officer Gr. II", "welfare-officer-grade-2"],
    ["Power Laundry Attender", "power-laundary-attender"],
    ["LDC", "ldc-2026"],
    ["Supervisor ICDS", "icds-supervisor"],
    ["Lab Assistant", "lab-assistant-higher-secondary"],
    ["SSC - MTS", "ssc-mts"],
    ["LP / UP Assistant", "lp-up-assistant"],
    ["Fireman/Firewoman", "fireman"],
    ["Assistant Prison Officer", "assistant-prison-officer"],
    ["University LGS - Prelims", "university-lgs"],
    ["SBCID - Malayalam", "sbcid-kerala-police"],
    ["KTET- III Mathematics", "ktet-3-mathematics"],
    ["Civil Police Officer/WCPO", "cpo"],
    ["HSA Social Science", "hsa-social-science"],
    ["KTET- III Social Science", "ktet-3-social-science"],
    ["LGS - Company Board", "lgs-company-board-2025"],
    ["RRB Group D - English", "rrb-group-d"],
    ["KAS Prelims", "kas-2025"],
    ["Junior Clerk Co-operative", "junior-clerk-cooperative"],
    ["Woman Fire & Rescue Officer", "woman-fire-rescue-officer"],
    ["KTET -  II (Science & Maths)", "ktet-2"],
    ["University Assistant Prelims - Malayalam", "university-assistant"],
    ["LSGS Mains Paper I", "lsgs-mains-2026"],
    ["Secretariat Asst Prelims - Malayalam", "secretariat-assistant-2025"],
    ["Women Civil Excise Officer", "women-civil-excise-officer-2026"],
    ["RRB Group D - Malayalam", "rrb-group-d-malayalam"],
    ["Boat Driver", "kerala-psc-boat-driver-notification"],
    ["Secretariat Computer Assistant", "secretariat-computer-assistant"],
  ];

  const search = document.querySelector(".exam-search");
  const form = search.querySelector("form");
  const input = form.elements.q;
  const results = search.querySelector(".exam-results");
  const status = results.querySelector(".exam-results-status");
  const list = results.querySelector(".exam-results-list");
  const directory = form.action + "/";

  function showResults() {
    const query = input.value.trim().toLowerCase();
    if (!query) {
      results.hidden = true;
      return;
    }

    const terms = query.split(/\s+/);
    const matches = exams.filter(([name, slug]) => {
      const searchable = name.toLowerCase() + " " + slug.replaceAll("-", " ");
      return terms.every((term) => searchable.includes(term));
    });
    const phrase = terms.join(" ");
    const matchingPhrase = ([name]) => Number(name.toLowerCase().includes(phrase));
    matches.sort((left, right) => matchingPhrase(right) - matchingPhrase(left));

    const items = matches.map(([name, slug]) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = directory + slug;
      link.textContent = name;
      item.append(link);
      return item;
    });

    results.hidden = false;
    list.replaceChildren(...items);
    const examLabel = matches.length === 1 ? "exam" : "exams";
    status.textContent = matches.length ? `${matches.length} ${examLabel} found` : "No exams found";
    results.scrollTop = 0;
  }

  function closeOutside(event) {
    if (!search.contains(event.target)) {
      results.hidden = true;
    }
  }

  input.addEventListener("input", showResults);
  input.addEventListener("focus", showResults);
  form.addEventListener("submit", (event) => {
    if (input.value.trim()) {
      event.preventDefault();
      showResults();
    }
  });
  search.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !results.hidden) {
      event.preventDefault();
      input.focus();
      results.hidden = true;
    }
  });
  document.addEventListener("pointerdown", closeOutside);
  document.addEventListener("focusin", closeOutside);
})();
