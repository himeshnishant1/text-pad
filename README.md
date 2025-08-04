# React Editor

This project is a React-based rich text editor using [Tiptap](https://tiptap.dev/) and custom extensions (e.g., page breaks). It demonstrates dynamic page splitting, print support, and live preview.

## Constraints & Trade-offs

- **Client-side only:** All logic runs in the browser; no backend or persistence.
- **Page splitting:** Relies on content length and DOM mutation observers, which may not perfectly match printed page breaks.
- **Extensions:** Custom extensions (like PageBreak) require maintenance and may not cover all edge cases.
- **Styling:** Uses plain CSS; no CSS-in-JS or advanced theming.
- **Performance:** Suitable for moderate documents; very large documents may impact responsiveness.

## Productionisation

To make this production-ready:
- **Testing:** Add unit and integration tests for editor logic and extensions.
- **Accessibility:** Ensure keyboard navigation and screen reader support.
- **Persistence:** Integrate with a backend or local storage for saving/loading documents.
- **Security:** Sanitize HTML to prevent XSS.
- **Error Handling:** Improve error boundaries and user feedback.
- **Styling:** Use a scalable CSS solution (e.g., CSS Modules, styled-components).
- **Performance:** Optimize rendering and consider virtualization for large documents.
- **Internationalization:** Support multiple languages and locales.

## Getting Started

```sh
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in