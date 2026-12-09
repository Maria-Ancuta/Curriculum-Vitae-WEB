Pentru ca să nu ți se mai strice blocurile de cod la copy-paste în editorul GitHub, am folosit indentare cu 4 spații în loc de apostrofuri inverse (`````), astfel încât GitHub să le recunoască garantat fără să mai încurce restul textului.

Șterge absolut tot ce ai acum în fișierul `README.md` și lipește doar textul de mai jos:

# Personal Web Portfolio & CV (GitHub API Integration)

A responsive, multi-section **Single Page Application (SPA)** built to showcase my academic background, technical skills, and software projects. The application dynamically integrates with the official **GitHub REST API** to fetch, filter, and display my public repositories in real time.

**[Live Demo](https://www.google.com/search?q=https://maria-ancuta.github.io/Curriculum-Vitae-WEB/)**

---

## Key Features

* **5-Page SPA Architecture:** Instant client-side navigation between **Home**, **About**, **Projects**, **Experience**, and **Contact** without page reloads, complete with browser history (`Back`/`Forward`) support.
* **Dynamic GitHub API Integration:** Asynchronously fetches public repositories from `https://api.github.com/users/Maria-Ancuta/repos` using `fetch` and `async/await`.
* **Original Repository Filtering:** Automatically filters out forked repositories (`fork === false`) and sorts projects chronologically by their last update.
* **Real-Time Live Search:** Client-side search bar that instantly filters project cards by repository name, description, or primary programming language.
* **Interactive Project Cards:** Displays project title, description (with fallback text), primary language, star count, fork count, and a direct link to the source code.
* **Responsive Design:** Clean, modern UI built with CSS Grid and Flexbox, adapting seamlessly to desktop, tablet, and mobile screens.

---

## Technologies Used

* **Frontend:** HTML5, CSS3 (Grid, Flexbox, CSS Animations), Vanilla JavaScript (ES6+)
* **Icons:** Font Awesome 6
* **API:** GitHub REST API v3
* **Hosting & CI/CD:** GitHub Pages

---

## Project Structure

```
Curriculum-Vitae-WEB/
├── index.html      # Main HTML structure containing the 5 SPA sections
├── style.css       # Custom styling, responsive layouts, and page transitions
├── app.js          # SPA routing logic, GitHub API fetch, live search, and form handling
└── README.md       # Project documentation

```

---

## Local Setup & Installation

To run this project locally on your machine:

1. **Clone the repository:**
git clone https://github.com/Maria-Ancuta/Curriculum-Vitae-WEB.git
2. **Navigate to the project directory:**
cd Curriculum-Vitae-WEB
3. **Run the application:**
Open `index.html` directly in your browser or use the **Live Server** extension in VS Code.

---

## Contact

* **GitHub:** [@Maria-Ancuta](https://www.google.com/search?q=https://github.com/Maria-Ancuta)
