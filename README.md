# Job Scheduler & Customer Manager

This is a simple web app for scheduling jobs and managing customer information.

## 🚀 Features
- Add customers with categories (e.g., Residential, Commercial)
- Schedule jobs for each customer with title + date
- View customer list and scheduled jobs

## 🛠️ Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Your app will be running at `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
npm run preview
```

## 🌐 Deploying on Vercel
1. Push this project to a new GitHub repository.
2. Go to [Vercel](https://vercel.com) and click **New Project**.
3. Import your GitHub repo and deploy.
4. Your app will be live on a free `.vercel.app` domain!

## 📂 Project Structure
```
job-scheduler-app/
├── index.html       # Main HTML file
├── package.json     # Project metadata & dependencies
├── src/
│   ├── App.jsx      # Main application component
│   └── main.jsx     # Entry point
```

---

✅ You now have a basic job scheduler + customer manager.  
You can extend it by adding authentication, database persistence, or invoices later.
