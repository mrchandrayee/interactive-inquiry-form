# Interactive Inquiry Form UI

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/interactive-inquiry-form/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive recreation of the inquiry/contact form shown in the uploaded 20.4-second screen recording.

## UI elements
- Orange gradient information panel titled "Let's Talk".
- Short service introduction and four benefit bullets.
- Dark slate inquiry form panel.
- Full Name, Email Address, Phone Number, Subject and Your Message fields.
- Orange gradient "Submit Inquiry" button with arrow.

## Functionality
- Responsive two-column desktop layout; stacked layout on smaller screens.
- Accessible labels and live validation messages.
- Email format, phone digit count, name, subject and message validation.
- Focus, hover and active button states.
- On valid submit, form data is collected and logged to the browser console; the form resets and shows a success message.

## Connect a backend
The demo intentionally does not send personal data to an external service. In `script.js`, replace the demo-only `console.info(...)` block with your own `fetch()` call to a trusted API endpoint or connect an email/form provider.

Example:

```js
const response = await fetch("/api/inquiries", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(formData)
});
if (!response.ok) throw new Error("Submission failed");
```

## Run locally
```bash
python -m http.server 8000
```
Open http://localhost:8000.

## Files
- `index.html` — form structure
- `style.css` — orange information panel, dark form, responsive styling and input states
- `script.js` — client-side validation and demo submit behavior

## Source extraction note
The screen recording clearly shows the title "Interactive Inquiry Form UI", the split orange/dark card, the five field placeholders and submit button. A CSS editor segment is also readable and includes `.input-group input, .input-group textarea` with 100% width, 15px padding, no border/outline, 12px radius, translucent white background, white text, 15px font, a subtle 1px border and `.3s` transition; textarea has `resize:none` and `min-height:120px`. The standalone recreation adapts these visible declarations to the compact screen design and adds responsive layout, accessible labels and working validation. It is a functional reconstruction, not a claim of a verbatim complete source dump.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
