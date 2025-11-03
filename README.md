# 🖼️ Image Search Application

A modern **Full Stack Image Search App** that allows users to log in using **Google Authentication**, search for images, view top search trends, and track search history.
Built using **MERN stack (MongoDB, Express.js, React.js, Node.js)** with a clean **TailwindCSS modern UI**.

---

## 🚀 Features

* 🔐 Secure Google Login via OAuth 2.0
* 🖼️ Real-time Image Search
* ⭐ View Top Searched Terms
* 🕓 Track User Search History
* 🎨 Modern Responsive UI (TailwindCSS)
* 🧠 Session-based Authentication using Cookies

---

## 🌈 Tech Stack

**Frontend:** React.js, TailwindCSS, Axios
**Backend:** Node.js, Express.js, Passport.js, MongoDB (Mongoose)

---

## ⚙️ Setup Instructions

### 1. Clone Repository

```bash
git clone https://github.com/yourusername/image-search-app.git
cd image-search-app
```

### 2. Install Dependencies

#### Backend

```bash
cd server
npm install
```

#### Frontend

```bash
cd ../client
npm install
```

---

## 🔑 Environment Variables

Create a `.env` file inside the **server** folder and add:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
CLIENT_URL=http://localhost:3000
SESSION_SECRET=your_secret_key
```

---

## ▶️ Run the Application

### Start Backend

```bash
cd server
npm start
```

### Start Frontend

```bash
cd client
npm start
```

Your app will be available at: **[http://localhost:3000](http://localhost:3000)**

---

## 🤕 API Testing (using `curl.exe`)

Use the following commands to test backend APIs:

### 1. Get Logged-in User

```bash
curl.exe -X GET http://localhost:5000/auth/user ^
  -H "Content-Type: application/json" ^
  -b cookies.txt -c cookies.txt
```

### 2. Search Images

```bash
curl.exe -X POST http://localhost:5000/api/search ^
  -H "Content-Type: application/json" ^
  -d "{\"term\": \"nature\"}" ^
  -b cookies.txt -c cookies.txt
```

### 3. Get Search History

```bash
curl.exe -X GET http://localhost:5000/api/history ^
  -H "Content-Type: application/json" ^
  -b cookies.txt -c cookies.txt
```

### 4. Get Top Searches

```bash
curl.exe -X GET http://localhost:5000/api/top-searches ^
  -H "Content-Type: application/json" ^
  -b cookies.txt -c cookies.txt
```

### 5. Logout

```bash
curl.exe -X GET http://localhost:5000/auth/logout ^
  -b cookies.txt -c cookies.txt
```

> The `-b cookies.txt -c cookies.txt` ensures cookies persist for session-based authentication.

---

## 📂 Folder Structure

```
ImageSearchApp/
│
├── client/                          # React Frontend
│   ├── src/
│   │   ├── components/              # Reusable UI components
│   │   │   ├── TopSearches.jsx
│   │   │   ├── HistoryList.jsx
│   │   │   └── SearchGrid.jsx
│   │   │
│   │   ├── pages/                   # Page-level components
│   │   │   ├── Home.jsx
│   │   │   └── Login.jsx
│   │   │
│   │   ├── App.jsx                  # Root component
│   │   ├── index.js                 # React DOM entry point
│   │   └── index.css                # Global & Tailwind styles
│   │
│   ├── tailwind.config.js           # TailwindCSS configuration
│   ├── postcss.config.js            # PostCSS config
│   ├── package.json                 # Client dependencies
│   └── package-lock.json
│
├── server/                          # Node.js / Express Backend
│   ├── config/                      # Passport & DB setup
│   │   └── passport.js
│   │
│   ├── models/                      # Mongoose models
│   │   ├── User.js
│   │   └── Search.js
│   │
│   ├── routes/                      # Express routes
│   │   ├── authRoutes.js
│   │   ├── searchRoutes.js
│   │   └── userRoutes.js
│   │
│   ├── server.js                    # Main Express server entry
│   ├── .env                         # Environment variables
│   ├── package.json                 # Backend dependencies
│   └── package-lock.json
│
├── API_Testing_Commands.txt         # cURL commands for API testing
├── README.md                        # Project documentation
```

---

## 🖼️ Screenshots

| Login Page                      | Home Page                     |
| ------------------------------- | ----------------------------- |
| ![Login](Screenshots/Login.png) | ![Home](Screenshots/Home.png) |

---

## 🧠 Author

**Sayli Kulkarni**
Computer Engineering Student | Full Stack Developer (MERN)
📧 [saylikulkarni0645@gmail.com](mailto:saylikulkarni0645@gmail.com)
🔗 [LinkedIn](https://www.linkedin.com/in/sayli-kulkarni-b73267331/)

---

## 🗪️ Deliverables

* Complete Source Code (`client` + `server`)
* `README.md`
* `API_Testing_Commands.txt` (cURL commands)
* `Assignment_Full_Stack_Developer.pdf`
* Screenshots (UI proof)

---

## 🔖 License

This project is developed as part of an academic assignment and is **for educational purposes only**.
