


/* =========================
   CONFIG
========================= */
const API_URL = "http://universities.hipolabs.com/search";

/* =========================
   DATA
========================= */
const universities = [
  { name: "Massachusetts Institute of Technology (MIT)", country: "USA", category: "Multiple", rank: 1, fees: 60000, acceptance: 4, website: "https://web.mit.edu" },
  { name: "Stanford University", country: "USA", category: "Multiple", rank: 2, fees: 58000, acceptance: 4, website: "https://www.stanford.edu" },
  { name: "Harvard University", country: "USA", category: "Multiple", rank: 3, fees: 57000, acceptance: 5, website: "https://www.harvard.edu" },
  { name: "California Institute of Technology (Caltech)", country: "USA", category: "Engineering", rank: 4, fees: 60000, acceptance: 6, website: "https://www.caltech.edu" },
  { name: "University of Oxford", country: "UK", category: "Multiple", rank: 5, fees: 40000, acceptance: 17, website: "https://www.ox.ac.uk" },
  { name: "University of Cambridge", country: "UK", category: "Multiple", rank: 6, fees: 42000, acceptance: 18, website: "https://www.cam.ac.uk" },
  { name: "Imperial College London", country: "UK", category: "Engineering", rank: 7, fees: 45000, acceptance: 14, website: "https://www.imperial.ac.uk" },
  { name: "ETH Zurich – Swiss Federal Institute", country: "Switzerland", category: "Engineering", rank: 8, fees: 2000, acceptance: 27, website: "https://ethz.ch" },
  { name: "University of Chicago", country: "USA", category: "Multiple", rank: 9, fees: 57000, acceptance: 7, website: "https://www.uchicago.edu" },
  { name: "UCL (University College London)", country: "UK", category: "Multiple", rank: 10, fees: 38000, acceptance: 15, website: "https://www.ucl.ac.uk" },
  { name: "National University of Singapore (NUS)", country: "Singapore", category: "Multiple", rank: 11, fees: 30000, acceptance: 11, website: "https://www.nus.edu.sg" },
  { name: "Nanyang Technological University (NTU)", country: "Singapore", category: "Multiple", rank: 12, fees: 28000, acceptance: 12, website: "https://www.ntu.edu.sg" },
  { name: "University of Pennsylvania", country: "USA", category: "Multiple", rank: 13, fees: 60000, acceptance: 5, website: "https://www.upenn.edu" },
  { name: "Yale University", country: "USA", category: "Multiple", rank: 14, fees: 58000, acceptance: 6, website: "https://www.yale.edu" },
  { name: "Princeton University", country: "USA", category: "Multiple", rank: 15, fees: 57000, acceptance: 5, website: "https://www.princeton.edu" },
  { name: "Cornell University", country: "USA", category: "Multiple", rank: 16, fees: 56000, acceptance: 8, website: "https://www.cornell.edu" },
  { name: "Tsinghua University", country: "China", category: "Engineering", rank: 17, fees: 15000, acceptance: 20, website: "https://www.tsinghua.edu.cn" },
  { name: "Peking University", country: "China", category: "Multiple", rank: 18, fees: 15000, acceptance: 25, website: "https://english.pku.edu.cn" },
  { name: "University of Michigan - Ann Arbor", country: "USA", category: "Multiple", rank: 19, fees: 45000, acceptance: 20, website: "https://www.umich.edu" },
  { name: "Duke University", country: "USA", category: "Multiple", rank: 20, fees: 55000, acceptance: 8, website: "https://www.duke.edu" },
  { name: "Johns Hopkins University", country: "USA", category: "Medical", rank: 21, fees: 58000, acceptance: 7, website: "https://www.jhu.edu" },
  { name: "University of Toronto", country: "Canada", category: "Multiple", rank: 22, fees: 30000, acceptance: 40, website: "https://www.utoronto.ca" },
  { name: "University of California, Berkeley", country: "USA", category: "Multiple", rank: 23, fees: 45000, acceptance: 18, website: "https://www.berkeley.edu" },
  { name: "University of California, Los Angeles (UCLA)", country: "USA", category: "Multiple", rank: 24, fees: 44000, acceptance: 22, website: "https://www.ucla.edu" },
  { name: "University of Edinburgh", country: "UK", category: "Multiple", rank: 25, fees: 34000, acceptance: 29, website: "https://www.ed.ac.uk" },
  { name: "King’s College London", country: "UK", category: "Multiple", rank: 26, fees: 36000, acceptance: 30, website: "https://www.kcl.ac.uk" },
  { name: "University of Manchester", country: "UK", category: "Multiple", rank: 27, fees: 33000, acceptance: 33, website: "https://www.manchester.ac.uk" },
  { name: "Australian National University (ANU)", country: "Australia", category: "Multiple", rank: 28, fees: 32000, acceptance: 30, website: "https://www.anu.edu.au" },
  { name: "University of Queensland", country: "Australia", category: "Multiple", rank: 29, fees: 31000, acceptance: 35, website: "https://www.uq.edu.au" },
  { name: "University of Melbourne", country: "Australia", category: "Multiple", rank: 30, fees: 35000, acceptance: 30, website: "https://www.unimelb.edu.au" },
  { name: "Seoul National University", country: "South Korea", category: "Multiple", rank: 31, fees: 28000, acceptance: 27, website: "https://www.snu.ac.kr" },
  { name: "McGill University", country: "Canada", category: "Multiple", rank: 32, fees: 28000, acceptance: 40, website: "https://www.mcgill.ca" },
  { name: "University of British Columbia (UBC)", country: "Canada", category: "Multiple", rank: 33, fees: 29000, acceptance: 41, website: "https://www.ubc.ca" },
  { name: "Hong Kong University of Science and Technology", country: "Hong Kong SAR", category: "Engineering", rank: 34, fees: 24000, acceptance: 26, website: "https://www.ust.hk" },
  { name: "University of Tokyo", country: "Japan", category: "Multiple", rank: 35, fees: 20000, acceptance: 30, website: "https://www.u-tokyo.ac.jp" },
  { name: "Kyoto University", country: "Japan", category: "Multiple", rank: 36, fees: 18000, acceptance: 28, website: "https://www.kyoto-u.ac.jp" },
  { name: "University of Sydney", country: "Australia", category: "Multiple", rank: 37, fees: 33000, acceptance: 35, website: "https://www.sydney.edu.au" },
  { name: "Monash University", country: "Australia", category: "Multiple", rank: 38, fees: 31000, acceptance: 35, website: "https://www.monash.edu" },
  { name: "Ludwig Maximilian University of Munich", country: "Germany", category: "Multiple", rank: 39, fees: 2000, acceptance: 30, website: "https://www.en.uni-muenchen.de" },
  { name: "Technical University of Munich", country: "Germany", category: "Engineering", rank: 40, fees: 2000, acceptance: 30, website: "https://www.tum.de" },
  { name: "KU Leuven", country: "Belgium", category: "Multiple", rank: 41, fees: 18000, acceptance: 40, website: "https://www.kuleuven.be" },
  { name: "Sorbonne University", country: "France", category: "Multiple", rank: 42, fees: 20000, acceptance: 30, website: "https://www.sorbonne-universite.fr" },
  { name: "University of Amsterdam", country: "Netherlands", category: "Multiple", rank: 43, fees: 15000, acceptance: 35, website: "https://www.uva.nl" },
  { name: "Uppsala University", country: "Sweden", category: "Multiple", rank: 44, fees: 18000, acceptance: 40, website: "https://www.uu.se" },
  { name: "University of Copenhagen", country: "Denmark", category: "Multiple", rank: 45, fees: 15000, acceptance: 40, website: "https://www.ku.dk" },
  { name: "Seoul National University of Science", country: "South Korea", category: "Engineering", rank: 46, fees: 26000, acceptance: 25, website: "https://www.snus.ac.kr" },
  { name: "University of Hong Kong", country: "Hong Kong SAR", category: "Multiple", rank: 47, fees: 25000, acceptance: 26, website: "https://www.hku.hk" },
  { name: "Pontifical Catholic University of Chile", country: "Chile", category: "Multiple", rank: 48, fees: 12000, acceptance: 45, website: "https://www.uc.cl" },
  { name: "Trinity College Dublin", country: "Ireland", category: "Multiple", rank: 49, fees: 23000, acceptance: 35, website: "https://www.tcd.ie" },
  { name: "University of Warwick", country: "UK", category: "Multiple", rank: 50, fees: 33000, acceptance: 37, website: "https://warwick.ac.uk" },
  // —————— Indian Universities Start Here ——————
  { name: "Indian Institute of Technology Bombay (IIT Bombay)", country: "India", category: "Engineering", rank: 51, fees: 15000, acceptance: 10, website: "https://www.iitb.ac.in" },
  { name: "Indian Institute of Technology Delhi (IIT Delhi)", country: "India", category: "Engineering", rank: 52, fees: 15000, acceptance: 9, website: "https://www.iitd.ac.in" },
  { name: "Indian Institute of Science (IISc)", country: "India", category: "Science", rank: 53, fees: 12000, acceptance: 8, website: "https://www.iisc.ac.in" },
  { name: "Indian Institute of Technology Madras (IIT Madras)", country: "India", category: "Engineering", rank: 54, fees: 15000, acceptance: 9, website: "https://www.iitm.ac.in" },
  { name: "Indian Institute of Technology Kanpur (IIT Kanpur)", country: "India", category: "Engineering", rank: 55, fees: 14000, acceptance: 10, website: "https://www.iitk.ac.in" },
  { name: "Indian Institute of Technology Kharagpur (IIT Kharagpur)", country: "India", category: "Engineering", rank: 56, fees: 13000, acceptance: 11, website: "https://www.iitkgp.ac.in" },
  { name: "Indian Institute of Technology Roorkee (IIT Roorkee)", country: "India", category: "Engineering", rank: 57, fees: 14000, acceptance: 12, website: "https://www.iitr.ac.in" },
  { name: "Indian Institute of Technology Guwahati (IIT Guwahati)", country: "India", category: "Engineering", rank: 58, fees: 13000, acceptance: 10, website: "https://www.iitg.ac.in" },
  { name: "Anna University", country: "India", category: "Engineering", rank: 59, fees: 10000, acceptance: 30, website: "https://www.annauniv.edu" },
  { name: "Birla Institute of Technology & Science (BITS Pilani)", country: "India", category: "Engineering", rank: 60, fees: 18000, acceptance: 8, website: "https://www.bits-pilani.ac.in" },
  { name: "University of Delhi", country: "India", category: "Multiple", rank: 61, fees: 9000, acceptance: 35, website: "https://www.du.ac.in" },
  { name: "Jadavpur University", country: "India", category: "Multiple", rank: 62, fees: 8000, acceptance: 30, website: "https://www.jaduniv.edu.in" },
  { name: "Indian Institute of Technology Hyderabad (IIT Hyderabad)", country: "India", category: "Engineering", rank: 63, fees: 14000, acceptance: 9, website: "https://www.iith.ac.in" },
  { name: "Indian Institute of Technology (BHU) Varanasi", country: "India", category: "Engineering", rank: 64, fees: 13000, acceptance: 10, website: "https://www.iitbhu.ac.in" },
  { name: "Jamia Millia Islamia", country: "India", category: "Multiple", rank: 65, fees: 7000, acceptance: 30, website: "https://www.jmi.ac.in" },
  { name: "Vellore Institute of Technology (VIT)", country: "India", category: "Engineering", rank: 66, fees: 15000, acceptance: 25, website: "https://www.vit.ac.in" },
  { name: "Manipal Academy of Higher Education", country: "India", category: "Multiple", rank: 67, fees: 16000, acceptance: 30, website: "https://manipal.edu" },
  { name: "Indian Institute of Information Technology, Allahabad (IIIT Allahabad)", country: "India", category: "Engineering", rank: 68, fees: 12000, acceptance: 20, website: "https://www.iiita.ac.in" },
  { name: "National Institute of Technology Tiruchirappalli (NIT Trichy)", country: "India", category: "Engineering", rank: 69, fees: 12000, acceptance: 25, website: "https://www.nitt.edu" },
  { name: "National Institute of Technology Karnataka (NITK)", country: "India", category: "Engineering", rank: 70, fees: 11000, acceptance: 27, website: "https://www.nitk.ac.in" },
  { name: "Indian Institute of Technology Indore (IIT Indore)", country: "India", category: "Engineering", rank: 71, fees: 13000, acceptance: 12, website: "https://iiti.ac.in" },
  { name: "Indian Institute of Technology Mandi (IIT Mandi)", country: "India", category: "Engineering", rank: 72, fees: 12000, acceptance: 15, website: "https://www.iitmandi.ac.in" },
  { name: "Indian Institute of Technology Bhubaneswar (IIT Bhubaneswar)", country: "India", category: "Engineering", rank: 73, fees: 12000, acceptance: 14, website: "https://www.iitbbs.ac.in" },
  { name: "Indian Institute of Technology Ropar (IIT Ropar)", country: "India", category: "Engineering", rank: 74, fees: 12000, acceptance: 13, website: "https://www.iitrpr.ac.in" },
  { name: "Indian Institute of Technology Jammu (IIT Jammu)", country: "India", category: "Engineering", rank: 75, fees: 11000, acceptance: 16, website: "https://iitjammu.ac.in" },
  { name: "Indian Institute of Technology Dharwad (IIT Dharwad)", country: "India", category: "Engineering", rank: 76, fees: 11000, acceptance: 17, website: "https://www.iitdh.ac.in" },
  { name: "Indian Institute of Technology Palakkad (IIT Palakkad)", country: "India", category: "Engineering", rank: 77, fees: 11000, acceptance: 18, website: "https://www.iitpkd.ac.in" },
  { name: "Indian Institute of Technology Tirupati (IIT Tirupati)", country: "India", category: "Engineering", rank: 78, fees: 11000, acceptance: 19, website: "https://www.iittp.ac.in" },
  { name: "Indian Institute of Technology (ISM) Dhanbad", country: "India", category: "Engineering", rank: 79, fees: 12000, acceptance: 22, website: "https://www.iitism.ac.in" },
  { name: "Indian Statistical Institute (ISI)", country: "India", category: "Science", rank: 80, fees: 11000, acceptance: 10, website: "https://www.isical.ac.in" },
  { name: "Delhi Technological University (DTU)", country: "India", category: "Engineering", rank: 81, fees: 10000, acceptance: 30, website: "https://www.dtu.ac.in" },
  { name: "Indian Institute of Technology Patna (IIT Patna)", country: "India", category: "Engineering", rank: 82, fees: 11000, acceptance: 20, website: "https://www.iitp.ac.in" },
  { name: "Indian Institute of Technology Goa (IIT Goa)", country: "India", category: "Engineering", rank: 83, fees: 10000, acceptance: 25, website: "https://iitgoa.ac.in" },
  { name: "Lovely Professional University (LPU)", country: "India", category: "Multiple", rank: 84, fees: 9000, acceptance: 40, website: "https://www.lpu.in" },
  { name: "Punjab Engineering College (PEC)", country: "India", category: "Engineering", rank: 85, fees: 8000, acceptance: 35, website: "https://www.pec.ac.in" },
  { name: "Birla Institute of Technology (BIT Mesra)", country: "India", category: "Engineering", rank: 86, fees: 9000, acceptance: 30, website: "https://www.bitmesra.ac.in" },
  { name: "Indian Institute of Science Education and Research (IISER Pune)", country: "India", category: "Science", rank: 87, fees: 12000, acceptance: 20, website: "https://www.iiserpune.ac.in" },
  { name: "Indian Institute of Science Education and Research (IISER Kolkata)", country: "India", category: "Science", rank: 88, fees: 12000, acceptance: 20, website: "https://www.iiserkol.ac.in" },
  { name: "Indian Institute of Science Education and Research (IISER Mohali)", country: "India", category: "Science", rank: 89, fees: 12000, acceptance: 20, website: "https://www.iisermohali.ac.in" },
  { name: "Indian Institute of Management Ahmedabad (IIMA)", country: "India", category: "Business", rank: 90, fees: 25000, acceptance: 10, website: "https://www.iima.ac.in" },
  { name: "Indian Institute of Management Bangalore (IIMB)", country: "India", category: "Business", rank: 91, fees: 25000, acceptance: 10, website: "https://www.iimb.ac.in" },
  { name: "Indian Institute of Management Calcutta (IIMC)", country: "India", category: "Business", rank: 92, fees: 25000, acceptance: 10, website: "https://www.iimcal.ac.in" },
  { name: "Indian Institute of Management Lucknow (IIML)", country: "India", category: "Business", rank: 93, fees: 24000, acceptance: 12, website: "https://www.iiml.ac.in" },
  { name: "Indian Institute of Management Kozhikode (IIMK)", country: "India", category: "Business", rank: 94, fees: 24000, acceptance: 12, website: "https://www.iimk.ac.in" },
  { name: "Indian Institute of Management Indore (IIMI)", country: "India", category: "Business", rank: 95, fees: 23000, acceptance: 12, website: "https://www.iimi.ac.in" },
  { name: "Indian Institute of Management Rohtak (IIM Rohtak)", country: "India", category: "Business", rank: 96, fees: 22000, acceptance: 15, website: "https://www.iimrohtak.ac.in" },
  { name: "Indian School of Business (ISB)", country: "India", category: "Business", rank: 97, fees: 30000, acceptance: 8, website: "https://www.isb.edu" },
  { name: "BITS Hyderabad", country: "India", category: "Engineering", rank: 98, fees: 18000, acceptance: 12, website: "https://www.bits-hyderabad.ac.in" },
  { name: "Amity University", country: "India", category: "Multiple", rank: 99, fees: 12000, acceptance: 45, website: "https://www.amity.edu" },
  { name: "Manipal Institute of Technology (MIT Manipal)", country: "India", category: "Engineering", rank: 100, fees: 15000, acceptance: 30, website: "https://manipal.edu/mita.html" },
];


/* =========================
   STATE
========================= */
let selected = [];

/* =========================
   DOM
========================= */
const list = document.getElementById("universityList");
const countryFilter = document.getElementById("countryFilter");
const categoryFilter = document.getElementById("categoryFilter");
const sortOption = document.getElementById("sortOption");
const searchInput = document.getElementById("searchInput");
const compareBtn = document.getElementById("compareBtn");
const compareModal = document.getElementById("compareModal");
const compareGrid = document.getElementById("compareGrid");
const emptyState = document.getElementById("emptyState");
const themeToggle = document.getElementById("themeToggle");
const hero = document.querySelector(".hero");
const hamburgerBtn = document.getElementById("hamburgerBtn");
const mainNav = document.getElementById("mainNav");
const backdrop = document.getElementById("backdrop");

/* =========================
   HELPERS
========================= */
const debounce = (fn, delay = 300) => {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), delay);
  };
};

const extractDomain = (url) => {
  try { return new URL(url).hostname; }
  catch { return url; }
};

const faviconCache = {};
const getFavicon = (domain) =>
  faviconCache[domain] ?? (faviconCache[domain] =
    `https://www.google.com/s2/favicons?domain=${domain}&sz=64`
  );

const getUniversityImage = (name) =>
  `https://source.unsplash.com/600x400/?university,campus,${encodeURIComponent(name)}`;

/* =========================
   HERO SLIDER
========================= */
const images = ['./MIT.jpeg', './Harvard.jpeg', './Stanford.jpeg'];
let currentIndex = 0;

function changeBackground() {
  if (!hero) return;
  hero.style.backgroundImage = `url('${images[currentIndex]}')`;
  currentIndex = (currentIndex + 1) % images.length;
}

changeBackground();
setInterval(changeBackground, 5000);

/* =========================
 
/* =========================
   MOBILE MENU
========================= */
const btn = document.getElementById("hamburgerBtn");

btn.addEventListener("click", () => {
  const expanded = btn.getAttribute("aria-expanded") === "true";

  btn.setAttribute("aria-expanded", !expanded);
});

/* =========================
   FILTERS
========================= */
function populateCountries() {
  if (!countryFilter) return;

  const countries = [...new Set(universities.map(u => u.country))].sort();

  countryFilter.innerHTML =
    `<option value="All">All</option>` +
    countries.map(c => `<option value="${c}">${c}</option>`).join("");
}

/* =========================
   RENDER
========================= */
function render(data) {
  if (!list) return;

  list.innerHTML = "";

  if (!data.length) {
    emptyState?.classList.remove("hidden");
    return;
  }

  emptyState?.classList.add("hidden");

  const fragment = document.createDocumentFragment();

  data.forEach(u => {
    const card = document.createElement("article");
    card.className = "card";

    const logo = getFavicon(extractDomain(u.website));
    const bg = getUniversityImage(u.name);

    card.style.backgroundImage = `url('${bg}')`;

    const isChecked = selected.some(s => s.name === u.name);

    card.innerHTML = `
      <div class="card-overlay">
        <div class="uni-header">
          <img class="logo" src="${logo}" loading="lazy">
          <h3>${u.name}</h3>
          <span class="rank-badge">#${u.rank}</span>
        </div>

        <p>${u.country}</p>
        <p>${u.category}</p>
        <p>$${u.fees.toLocaleString()}</p>
        <p>${u.acceptance}%</p>

        <p><a href="${u.website}" target="_blank">Visit</a></p>

        <label>
          <input type="checkbox" data-name="${u.name}" ${isChecked ? "checked" : ""}>
          Compare
        </label>
      </div>
    `;

    fragment.appendChild(card);
  });

  list.appendChild(fragment);
}

/* =========================
   SELECTION LOGIC
========================= */
if (list) {
  list.addEventListener("change", (e) => {
    if (!e.target.matches('input[type="checkbox"]')) return;

    const uni = universities.find(u => u.name === e.target.dataset.name);
    if (!uni) return;

    if (e.target.checked) {
      if (selected.length >= 3) {
        e.target.checked = false;
        alert("Max 3 universities allowed");
        return;
      }

      if (!selected.some(s => s.name === uni.name)) {
        selected.push(uni);
      }

    } else {
      selected = selected.filter(u => u.name !== uni.name);
    }

    if (compareBtn) {
      compareBtn.disabled = selected.length < 2;
    }
  });
}

/* =========================
   FILTER ENGINE
========================= */
function applyFilters() {
  let filtered = [...universities];

  const term = searchInput?.value?.toLowerCase() || "";

  if (term) {
    filtered = filtered.filter(u =>
      u.name.toLowerCase().includes(term)
    );
  }

  if (countryFilter?.value !== "All") {
    filtered = filtered.filter(u =>
      u.country === countryFilter.value
    );
  }

  if (categoryFilter?.value !== "All") {
    filtered = filtered.filter(u =>
      u.category === categoryFilter.value
    );
  }

  const sortVal = sortOption?.value;

  filtered.sort((a, b) => {
    if (sortVal === "rank") return a.rank - b.rank;
    if (sortVal === "fees") return a.fees - b.fees;
    return a.acceptance - b.acceptance;
  });

  render(filtered);
}

/* =========================
   COMPARE MODAL
========================= */
if (compareBtn) {
  compareBtn.onclick = () => {
    if (!compareModal || !compareGrid) return;

    compareGrid.innerHTML = "";

    selected.forEach(u => {
      const logo = getFavicon(extractDomain(u.website));

      compareGrid.innerHTML += `
        <div class="card">
          <div class="uni-header">
            <img class="logo" src="${logo}">
            <h3>${u.name}</h3>
          </div>
          <p>${u.category}</p>
          <p>#${u.rank}</p>
          <p>$${u.fees.toLocaleString()}</p>
          <p>${u.acceptance}%</p>
        </div>
      `;
    });

    compareModal.classList.remove("hidden");
  };
}

/* =========================
   CLOSE MODAL
========================= */
const closeBtn = document.getElementById("closeModalBtn");

closeBtn?.addEventListener("click", () =>
  compareModal?.classList.add("hidden")
);

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    compareModal?.classList.add("hidden");
  }
});

compareModal?.addEventListener("click", (e) => {
  if (e.target === compareModal) {
    compareModal.classList.add("hidden");
  }
});

/* =========================
   EVENTS
========================= */
searchInput?.addEventListener("input", debounce(applyFilters, 300));
countryFilter?.addEventListener("change", applyFilters);
categoryFilter?.addEventListener("change", applyFilters);
sortOption?.addEventListener("change", applyFilters);

/* =========================
   INIT
========================= */
populateCountries();
applyFilters();

document
  .getElementById("googleLoginBtn")
  .addEventListener("click", googleLogin);

