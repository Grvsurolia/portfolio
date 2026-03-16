document.addEventListener("DOMContentLoaded", function () {

  /* =========================
     Smooth Scroll Navigation
  ========================= */

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {

      const target = document.querySelector(this.getAttribute("href"))

      if (target) {
        e.preventDefault()
        target.scrollIntoView({
          behavior: "smooth"
        })
      }

    })
  })


  /* =========================
     Typing Animation
  ========================= */

  const roles = [
    "Senior Python Developer",
    "AI Integrations Engineer",
    "Data Engineering Specialist",
    "Backend Architect"
  ]

  const typingElement = document.querySelector(".typing")

  if (typingElement) {

    let roleIndex = 0
    let charIndex = 0
    let isDeleting = false

    function type() {

      const currentRole = roles[roleIndex]

      if (isDeleting) {
        charIndex--
      } else {
        charIndex++
      }

      typingElement.textContent = currentRole.substring(0, charIndex)

      if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true
        setTimeout(type, 1200)
        return
      }

      if (isDeleting && charIndex === 0) {
        isDeleting = false
        roleIndex++
        if (roleIndex === roles.length) roleIndex = 0
      }

      setTimeout(type, isDeleting ? 50 : 100)
    }

    type()
  }


  /* =========================
     GitHub Projects Loader
  ========================= */

  const projectsContainer = document.getElementById("projects-container")

  if (projectsContainer) {

    fetch("https://api.github.com/users/Grvsurolia/repos")
      .then(response => {

        if (!response.ok) {
          throw new Error("GitHub API error")
        }

        return response.json()
      })

      .then(repos => {

        repos
          .sort((a, b) => b.stargazers_count - a.stargazers_count)
          .slice(0, 6)
          .forEach(repo => {

            const card = document.createElement("div")
            card.className = "project"

            card.innerHTML = `
              <h3>${repo.name}</h3>
              <p>${repo.description || "No description available"}</p>
              <a href="${repo.html_url}" target="_blank">View Repository →</a>
            `

            projectsContainer.appendChild(card)

          })

      })

      .catch(error => {
        console.error("Error loading GitHub repos:", error)
      })

  }


  /* =========================
     Skills Radar Chart
  ========================= */

  const chartCanvas = document.getElementById("skillsChart")

  if (chartCanvas && typeof Chart !== "undefined") {

    new Chart(chartCanvas, {
      type: "radar",

      data: {
        labels: [
          "Python",
          "Django",
          "FastAPI",
          "Data Engineering",
          "AI Integration",
          "Cloud"
        ],

        datasets: [{
          label: "Skill Level",
          data: [95, 90, 85, 88, 80, 75],
          borderWidth: 2
        }]
      },

      options: {
        responsive: true,
        scales: {
          r: {
            beginAtZero: true,
            suggestedMax: 100
          }
        }
      }
    })

  }

})