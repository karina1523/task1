# Task Manager — React + Express + MongoDB

Texnik topshiriqqa asosan tayyorlangan fullstack loyiha.

## Tuzilma

```
project/
  backend/   - Express + MongoDB API
  frontend/  - React (Vite) + Tailwind CSS
```

## Backend ishga tushirish

```bash
cd backend
npm install
cp .env.example .env   # MONGO_URI va JWT_SECRET ni to'ldiring
npm run dev
```

Server: `http://localhost:5000`

## Frontend ishga tushirish

```bash
cd frontend
npm install
npm run dev
```

Sayt: `http://localhost:5173`

## Asosiy imkoniyatlar

**Backend**
- Express server (CORS, JSON parser, helmet, rate limiting)
- MongoDB + Mongoose (3 model: User, Task, Category)
- JWT autentifikatsiya (register/login)
- Parollar bcrypt bilan hashlangan
- Middleware: auth, logger, error handler
- To'liq CRUD (`GET`, `POST`, `PUT`, `DELETE`) pagination bilan

**Frontend**
- Axios orqali backend bilan aloqa (token interceptor)
- Token localStorage'da saqlanadi
- Protected routes (faqat login bo'lganlar uchun)
- Login/Register sahifalari — form validatsiya bilan
- Loading va error holatlari
- Dark mode (localStorage'da saqlanadi)
- React Context orqali auth state boshqaruvi

## API endpointlar

| Method | Endpoint | Tavsif |
|---|---|---|
| POST | /api/auth/register | Ro'yxatdan o'tish |
| POST | /api/auth/login | Kirish (JWT qaytaradi) |
| GET | /api/tasks | Vazifalar ro'yxati (pagination) |
| GET | /api/tasks/:id | Bitta vazifa |
| POST | /api/tasks | Vazifa yaratish (auth) |
| PUT | /api/tasks/:id | Vazifani yangilash (auth) |
| DELETE | /api/tasks/:id | Vazifani o'chirish (auth) |
| GET/POST/PUT/DELETE | /api/categories | Kategoriyalar CRUD (auth) |

## GitHub'ga joylashtirish

Talabga ko'ra frontend va backend alohida papkalarda: shu tuzilmani to'g'ridan-to'g'ri push qilsangiz bo'ladi (ikkalasi bitta repo ichida, alohida papkalarda joylashgan).
