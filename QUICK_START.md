# Quick Start Guide

## ⚡ 5-Minute Setup

### 1️⃣ Prerequisites
- Install [Node.js](https://nodejs.org/) (v14+)
- Install [MongoDB Community](https://www.mongodb.com/try/download/community)
- Install [Git](https://git-scm.com/)

### 2️⃣ Clone/Download Project
```bash
cd Desktop
# Your project is already here: ./Hotstar
cd Hotstar
```

### 3️⃣ Start MongoDB
**Windows:**
```bash
mongod
```

**Mac:**
```bash
brew services start mongodb-community
```

**Docker (Alternative):**
```bash
docker run -d -p 27017:27017 --name hotstar-mongo mongo
```

### 4️⃣ Terminal 1 - Backend Server
```bash
cd backend
npm install
npm run dev
```
✅ Backend runs on `http://localhost:5000`

### 5️⃣ Terminal 2 - Frontend Server
```bash
cd frontend
npm install
npm start
```
✅ Frontend runs on `http://localhost:3000`

### 6️⃣ Seed Sample Data (Terminal 3 - Optional)
```bash
cd backend
node seed.js
```
Loads 8 sample shows into MongoDB

---

## 🧪 Test the Application

### Option A: Use the UI
1. Go to `http://localhost:3000`
2. Click "Register" and create an account
3. Login with your credentials
4. Browse and explore shows!

### Option B: Use Postman
1. Import API endpoints from `API_TESTING_GUIDE.md`
2. Test all features programmatically

---

## 📁 Project Structure

```
Hotstar/
├── backend/          ← Node.js + Express API
├── frontend/         ← React.js UI
├── README.md         ← Full documentation
├── ARCHITECTURE.md   ← System design
└── API_TESTING_GUIDE.md ← API examples
```

---

## 🔑 Key Files

| File | Purpose |
|------|---------|
| `backend/server.js` | Main backend entry |
| `backend/.env` | Backend config |
| `frontend/src/App.js` | Main React component |
| `frontend/.env` | Frontend config |
| `backend/seed.js` | Sample data loader |

---

## 🆘 Troubleshooting

### MongoDB Won't Connect
```
Error: ECONNREFUSED
Solution: Start MongoDB with 'mongod'
```

### Port 5000 Already in Use
```
Solution: Kill process or change PORT in backend/.env
```

### npm install Fails
```
Solution: Try npm cache clean --force
Then: npm install again
```

### CORS Error
```
Solution: Ensure backend is running on :5000
Check: frontend .env has correct API_URL
```

---

## 📚 Learn More

- [Full README](./README.md) - Complete documentation
- [Architecture](./ARCHITECTURE.md) - System design details
- [API Guide](./API_TESTING_GUIDE.md) - All API endpoints

---

## 🎯 Next Steps

### For Learning
1. Explore `/backend/models` - Database schemas
2. Check `/backend/controllers` - Business logic
3. Review `/frontend/src/App.js` - Routing

### For Customization
1. Change theme colors in CSS files
2. Update API endpoints in `/frontend/src/services/api.js`
3. Add new routes in backend `/routes`

### For Deployment
1. Build frontend: `cd frontend && npm run build`
2. Deploy frontend to Netlify/Vercel
3. Deploy backend to Heroku/Railway

---

## 📞 Support

- Check `README.md` for detailed docs
- See `ARCHITECTURE.md` for design questions
- Test APIs using `API_TESTING_GUIDE.md`

---

## 🎉 You're All Set!

Your Hotstar streaming platform is ready to use!

Happy coding! 🚀
