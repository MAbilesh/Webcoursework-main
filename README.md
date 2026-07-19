# ReelWave — Entertainment Hub

A multi-page entertainment website covering movies, sport, music and video games, built as a group coursework project.

## Pages

| Page | File |
|---|---|
| Home | `index.html` |
| Shop | `shop.html` |
| Billing / checkout | `billing.html` |
| Order confirmation | `success.html` |
| Comments / feedback | `comments.html` |
| Quiz | `quiz.html` |
| Site map | `sitemap.html` |
| Gallery | `gallery.html` |
| About us | `about.html` |
| Books (additional content) | `books.html` |
| Video games (additional content) | `videogames.html` |
| Entertainment — sport & music (additional content) | `entertainment.html` |
| Movies (additional content) | `movies.html` |
| Intro / splash page | `presentation.html` |
| Page editor credits | `editor-abilesh.html`, `editor-sandali.html`, `editor-tharindi.html`, `editor-hasith.html` |

## Structure

- `styles.css` — shared stylesheet for the whole site (design tokens, layout, components)
- `main.js` — shared behavior: shopping cart, quiz logic, feedback form, mobile navigation, scroll reveal
- `img/`, `image/`, `Student04Photos/` — image assets, organized by which team member originally owned that content

## Team

| Name | Role | Pages |
|---|---|---|
| Abilesh Mahendra | Student 1 | Shop, billing, entertainment |
| Sandali Vithanage | Student 2 | Home, comments, books |
| Tharindi Theshala | Student 3 | Quiz, about us, movies |
| Hasith Vikasitha | Student 4 | Gallery, site map, video games |

## Running locally

Opening `index.html` directly from disk (`file://`) works, but for the smoothest experience — correct caching, no browser security warnings — serve it through a local server instead:

```bash
python -m http.server
```

Then visit `http://localhost:8000`.
