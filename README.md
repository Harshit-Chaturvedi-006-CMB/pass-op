# Pass-Op

A lightweight React + Vite password manager demo that stores saved credentials locally and provides a simple edit/delete experience.

> This project is intended as a small proof-of-concept app, not as a production password vault. Stored passwords are saved in browser `localStorage`.

---

## 🚀 What it does

- Add website, username, and password entries.
- Save entries to browser storage and display them immediately.
- Edit or delete saved records.
- Show/hide password values securely in the list.
- Copy passwords to clipboard with one click.



---

## 📁 Project structure

- `src/App.jsx` — shared application state for saved passwords.
- `src/components/Form.jsx` — add and edit password entries.
- `src/components/Passwords.jsx` — list stored credentials.
- `src/components/Data.jsx` — each row with hide/show, copy, edit, and delete controls.

---

## 🧠 How the main flow works

1. `App.jsx` loads saved passwords from `localStorage` once.
2. `Form.jsx` receives the current password list and updates it on save.
3. `Passwords.jsx` renders rows from shared app state.
4. `Data.jsx` masks password text by default and toggles visibility per row.

---

## ▶️ Run locally

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

---

## ✍️ Usage guide

1. Enter a website URL, username, and password.
2. Click **Save Password**.
3. The password appears in the table below.
4. Click the eye icon to toggle visibility.
5. Click the copy icon to copy the password.
6. Use the edit icon to load the entry back into the form.
7. Use the delete icon to remove the entry.

---

## 💡 Notes

- This app uses browser `localStorage`, so saved data stays only on the same device and browser.
- For production, a backend and real encryption would be required.
- The current `passopmongo/backend` folder contains a minimal Express server with an empty `.env` placeholder.

---

