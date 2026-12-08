// Schimbă cu username-ul tău real de pe GitHub
const GITHUB_USERNAME = 'Maria-Ancuta';
 
// Selectăm elementul din HTML unde vom introduce cardurile
const projectsContainer = document.getElementById('github-projects');

const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-link');
const navToggle = document.querySelector('.nav-toggle');
const navLinksContainer = document.querySelector('.nav-links');

function showPage(pageId) {
    const targetId = document.getElementById(pageId) ? pageId : 'acasa';

    pages.forEach(page => page.classList.remove('active-page'));
    document.getElementById(targetId).classList.add('active-page');

    navLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.page === targetId);
    });

    navLinksContainer.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateFromHash() {
    showPage(window.location.hash.replace('#', '') || 'acasa');
}

document.querySelectorAll('[data-page], .nav-link').forEach(link => {
    link.addEventListener('click', () => {
        const pageId = link.dataset.page;
        if (pageId) {
            window.location.hash = pageId;
        }
    });
});

navToggle?.addEventListener('click', () => {
    const isOpen = navLinksContainer.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
});

window.addEventListener('hashchange', updateFromHash);
updateFromHash();

async function fetchGitHubProjects() {
    try {
        // Efectuăm cererea de tip fetch către endpoint-ul oficial GitHub
        const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=10`);
        
        // Verificăm dacă request-ul a avut succes (status 200)
        if (!response.ok) {
            throw new Error('Nu s-au putut încărca proiectele din GitHub.');
        }

        const repositories = await response.json();

        // Golim containerul (ștergem mesajul "Se încarcă proiectele...")
        projectsContainer.innerHTML = '';

        // Verificăm dacă utilizatorul are repository-uri publice
        if (repositories.length === 0) {
            projectsContainer.innerHTML = '<p class="loading">Niciun proiect public găsit.</p>';
            return;
        }

        // Luăm primele proiecte din listă 
        // Sortarea din URL le aduce pe cele mai recent actualizate
        const topProjects = repositories.slice(0, 6); 

        // Iterăm prin fiecare repository și generăm codul HTML pentru card
        topProjects.forEach(repo => {
            // Cerință: Text default dacă descrierea lipsește
            const descriptionText = repo.description ? repo.description : "Fără descriere disponibilă.";
            
            // Cerință: Limbaj principal
            const languageText = repo.language ? repo.language : "Nespecificat";

            // Crearea structurii cardului
            const cardHTML = `
                <div class="project-card">
                    <div>
                        <h4>${repo.name}</h4>
                        <p class="description">${descriptionText}</p>
                    </div>
                    <div>
                        <div class="project-meta">
                            <span><i class="fa-solid fa-code" style="color: #3498db;"></i> ${languageText}</span>
                            <span><i class="fa-solid fa-star" style="color: #f1c40f;"></i> ${repo.stargazers_count}</span>
                            <span><i class="fa-solid fa-code-fork" style="color: #2ecc71;"></i> ${repo.forks_count}</span>
                        </div>
                        <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="btn-github">
                            <i class="fa-brands fa-github"></i> Vezi Codul Sursă
                        </a>
                    </div>
                </div>
            `;

            // Adăugăm cardul în containerul principal din pagină
            projectsContainer.innerHTML += cardHTML;
        });

    } catch (error) {
        console.error('Eroare la preluarea datelor:', error);
        projectsContainer.innerHTML = `<p class="loading" style="color: red;">Eroare: ${error.message}</p>`;
    }
}

// Apelăm funcția imediat ce se încarcă scriptul/pagina
fetchGitHubProjects();

const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm?.addEventListener('submit', event => {
    event.preventDefault();
    formStatus.textContent = 'Mesajul a fost pregătit cu succes. Îți mulțumesc pentru mesaj!';
    contactForm.reset();
});