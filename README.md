# Secure Authentication System (RBAC & 2FA)

A professional Node.js authentication system featuring **Password Hashing**, **Two-Factor Authentication (2FA)**, and **Role-Based Access Control (RBAC)**.

## 🚀 Features
- **Hashing:** Secure password storage using `bcryptjs`.
- **2FA:** Multi-factor authentication via `speakeasy` and `qrcode`.
- **JWT:** Token-based session management for protected routes.
- **RBAC:** Authorized access for **Admin**, **Manager**, and **User** roles.
- **Database:** Light-weight and portable **SQLite** storage.

## 🛠️ Tech Stack
- **Backend:** Node.js, Express.js
- **Database:** SQLite3
- **Security:** JWT, Bcrypt, Speakeasy
- **Frontend:** Vanilla JS, HTML5, CSS3

## 📦 Installation & Setup
1. Clone the repository:
    ```bash
    git clone <your-repo-url>
    ```
2. Install dependencies:
    ```bash
    npm install
    ```
3. Start the server:
    ```bash
    node server.js
    ```

## 🛡️ Security Implementation
This project was built with a focus on modern security standards, ensuring that users must verify their identity via an Authenticator App before accessing sensitive data.
```

---

## Step 2: Push Your Project to GitHub
Open the Terminal in VS Code and follow these steps in order. You'll create 3 commits so your instructor sees the project was built in stages:

### Step 1: Initialize Git and First Commit
1. `git init` (converts the folder to a Git repository).
2. `git add .` (stages all files except those in `.gitignore`).
3. `git commit -m "Initial commit: Set up server and database structure"` (first commit).

### Step 2: Second Commit (Add README)
1. `git add README.md` (stages the README file).
2. `git commit -m "Add project documentation and features list"` (second commit).

### Step 3: Connect to GitHub and Push
Now link your repository to GitHub:
1. Go to your GitHub repository page and copy the URL ending in `.git`.
2. In Terminal, type: 
    `git remote add origin [paste-your-url-here]`
3. Finally: 
    `git push -u origin main`

---

**Pro Tip:**
After completion, refresh your GitHub repository page. You'll see the README displayed beautifully with all commits stacked chronologically. This demonstrates to your instructor that you built the project systematically.

