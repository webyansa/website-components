# Project architecture

- Keep the Deem maintenance options self-contained in `public/deem/` using HTML and CSS only; this makes each option uploadable without application tooling.
- The second Deem option uses `index-2.html` and `style-2.css`, independently of the first option, so changing either design does not affect the other.
