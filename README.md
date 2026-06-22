# 🌿 HR Employee Leave Management Portal

A premium, highly interactive, and beautiful single-page dashboard application built with **HTML5, Vanilla CSS, and JavaScript**. This tool allows employees to request leaves, inspect their live balances, and enables HR managers to review requests, filter by employee/status, and approve or reject submissions in real-time.

All application states are persisted in your web browser's `localStorage`, meaning refreshing or closing the page will not lose your requests or balances.

---

## ✨ Features

- **Dual-Role Workspace Selector**: Switch instantly between **Employee View** and **HR Admin View**.
- **Employee Simulation**: Switch between multiple seeded employee profiles to test different leave balances and requests.
- **Leave Types Supported**: Annual Leave, Sick Leave, Casual Leave, and Unpaid Leave.
- **Smart Leave Request Form**:
  - Automatically calculates duration based on business days (excludes Saturdays and Sundays).
  - Performs live balance validation (disables submission if request exceeds remaining leave).
  - Validates dates (prevents start date being after end date).
- **Interactive HR Manager Console**:
  - Live statistics counter widgets (Total, Pending, Approved, Rejected).
  - Quick Search and Multi-Criteria Filtering (by Employee Name, Status, and Leave Type).
  - Approval and Rejection flow with optional manager feedback/remarks.
- **Visual Micro-animations**: Custom animated status indicators, transitions, responsive slate-indigo theme, and dynamic system toast alerts.
- **Reset Button**: Restore the original seed data at any time with a single click.

---

## 📁 File Structure

```text
hr-leave-management/
├── index.html         # Document markup & UI structure
├── styles.css         # Premium dark-blue/indigo CSS variables, animations & layouts
├── app.js             # Data-binding, state management, validations, and logic
└── README.md          # Setup, run, and GitHub deployment instructions (this file)
```

---

## 🚀 How to Run Locally

You can run this project directly on your computer without installing any dependencies or setting up a database server:

### Option A: Standard Run (Easiest)
1. Navigate into the `hr-leave-management` folder.
2. Double-click `index.html` to open it instantly in Google Chrome, Microsoft Edge, Firefox, or Safari.

### Option B: VS Code Live Server (Recommended)
1. Open Visual Studio Code (VS Code).
2. Click **File -> Open Folder...** and select this `hr-leave-management` directory.
3. Install the **Live Server** extension (by Ritwick Dey) if you don't have it.
4. Right-click `index.html` and select **Open with Live Server** (or click "Go Live" at the bottom right corner).
5. The app will open at `http://127.0.5.1:5500/index.html`.

---

## 🐙 How to Upload to GitHub

Follow these steps to upload this project to your own GitHub account:

### Step 1: Open in VS Code
Open VS Code, click **File -> Open Folder...**, and select the `hr-leave-management` directory.

### Step 2: Initialize Git Repository
Open the terminal in VS Code (`Ctrl + ~` or `Ctrl + Shift + ~` on Windows) and run:
```bash
git init
```

### Step 3: Add Files & Create First Commit
Stage all files and commit them locally:
```bash
git add .
git commit -m "Initial commit: HR Leave Management Tool"
```

### Step 4: Create a New Repo on GitHub
1. Log in to your account at [GitHub](https://github.com).
2. Click the **New** button (or "+" icon in the top right -> **New repository**).
3. Name your repository `hr-leave-management`.
4. Choose whether you want it to be **Public** or **Private**.
5. Leave "Add a README", ".gitignore", and "Choose a license" **UNCHECKED** (since you already have code).
6. Click **Create repository**.

### Step 5: Link Local Repo to GitHub & Push
Copy the commands from the GitHub instruction page and run them in your VS Code terminal (replace `YOUR_USERNAME` with your actual GitHub username):
```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/hr-leave-management.git
git push -u origin main
```

---

## 🌐 Deploy Live with GitHub Pages (Free)

Once your code is pushed to GitHub, you can publish it as a live website that anyone can open:

1. In your GitHub repository page, click the **Settings** tab.
2. Scroll down the left sidebar and click on **Pages** (under the "Code and automation" section).
3. Under **Build and deployment -> Source**, make sure it is set to **Deploy from a branch**.
4. Under **Branch**, change `None` to `main`, keep folder set to `/ (root)`, and click **Save**.
5. Wait about 1-2 minutes.
6. Refresh the page, and you will see a banner at the top of the Pages settings showing your live URL:
   `https://YOUR_USERNAME.github.io/hr-leave-management/`
