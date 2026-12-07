<img width="1470" height="837" alt="Screenshot 2026-12-07 at 3 48 36 PM" src="https://github.com/user-attachments/assets/b8003232-de27-4ffd-827e-c51269983435" />
<img width="1470" height="828" alt="Screenshot 2026-12-07 at 3 48 55 PM" src="https://github.com/user-attachments/assets/8dd03a61-5f29-43e2-9c59-000b7afeaefa" />
<img width="1470" height="834" alt="Screenshot 2026-12-07 at 3 49 10 PM" src="https://github.com/user-attachments/assets/5e682ecf-35f0-49d6-84be-edb14995589b" />
<img width="1470" height="842" alt="Screenshot 2026-12-07 at 3 49 18 PM" src="https://github.com/user-attachments/assets/9d4a29d9-6b8e-4019-a03c-8d8133aa75ea" />
<img width="1470" height="834" alt="Screenshot 2026-12-07 at 3 49 29 PM" src="https://github.com/user-attachments/assets/b5ebf461-a9cc-46e6-9130-af2dea92e057" />
<img width="1470" height="841" alt="Screenshot 2026-12-07 at 3 49 42 PM" src="https://github.com/user-attachments/assets/cb081492-16dd-4f23-8a16-2c072a133c8f" />
<img width="1470" height="834" alt="Screenshot 2026-12-07 at 3 49 52 PM" src="https://github.com/user-attachments/assets/158aa648-3ee9-4f11-8006-5777f5a0511d" />
<img width="1470" height="840" alt="Screenshot 2026-12-07 at 3 50 04 PM" src="https://github.com/user-attachments/assets/a621fae2-9620-40ec-874b-cc826cec5d4f" />
# SpendWise – Personal Finance Tracker

A full-stack personal finance tracker built with Vue.js, Node.js, Express, and MongoDB. Features secure authentication, expense management, and a responsive dashboard. Deployed on Render.

**Live Application:** https://spendwise-fkfj.onrender.com

**GitHub Repository:** https://github.com/pavi-collab/SpendWise


## Overview

SpendWise is a web-based expense tracking application designed to make personal financial management simpler and more organized.

Users can create an account, securely log in, record expenses, update or delete transactions, and monitor their overall spending through a centralized dashboard.

The application uses a Vue.js frontend, Node.js and Express backend, and MongoDB Atlas for persistent data storage.

## Features

- **User Authentication:** Account registration and login using JWT-based authentication.
- **Expense Management:** Create, view, edit, and delete expense records.
- **Dashboard:** View expenses and monitor total spending.
- **Persistent Storage:** Store user and expense information in MongoDB Atlas.
- **User Preferences:** Manage profile information and application preferences.
- **Responsive Interface:** Access the application across desktop and mobile screen sizes.
- **Protected Access:** Authenticate API requests using JWT tokens.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | Vue.js 3, Vite, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| API | REST API |
| Deployment | Render |
| Version Control | Git, GitHub |

## Application Architecture

```text
              User
               |
               v
       Vue.js Frontend
        (Render Static Site)
               |
               v
        REST API Requests
               |
               v
       Node.js + Express
        (Render Web Service)
               |
          +----+----+
          |         |
          v         v
     JWT Auth    API Routes
          |         |
          +----+----+
               |
               v
         MongoDB Atlas
          (Database)
```

## Project Structure

```text
SpendWise/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── views/
│   │   ├── App.vue
│   │   └── ...
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Local Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/pavi-collab/SpendWise.git
cd SpendWise
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_generated_secret
CLIENT_ORIGIN=http://localhost:5173
```

### 3. Start the backend

```bash
npm start
```

### 4. Configure the frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the client directory:

```env
VITE_API_BASE_URL=http://localhost:5001
```

### 5. Start the frontend

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Deployment

SpendWise is deployed using Render.

- **Frontend:** Render Static Site
- **Backend:** Render Web Service
- **Database:** MongoDB Atlas

The frontend communicates with the deployed backend through environment-based API configuration.

## Security

- JWT-based authentication for protected API requests.
- Password hashing for account credentials.
- Environment variables for sensitive configuration.
- `.env` files excluded from version control.

**Important:** Never commit database credentials, JWT secrets, or other sensitive environment variables to GitHub.

## Future Improvements

- Expense analytics and interactive visualizations.
- Monthly and yearly spending summaries.
- Budget creation and tracking.
- Expense category comparisons.
- Data export functionality.
- Financial insights and spending recommendations.

## Author

**Pavani Dabbugottu**

Master's Student in Computer Science  
University of New Haven

GitHub: https://github.com/pavi-collab

---

*SpendWise – Track smarter. Spend wiser.*
