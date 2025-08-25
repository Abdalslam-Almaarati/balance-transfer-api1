// const express = require('express');
// const cors = require('cors');
// const dotenv = require('dotenv');
// const connectDB = require('./config/db');

// dotenv.config();
// connectDB();

// const app = express();

// // إعداد الميدل وير
// app.use(cors());
// app.use(express.json()); // ⚠️ مهم جداً لتفسير Body JSON

// // تحميل المسارات
// app.use('/api/auth', require('./routes/authRoutes'));
// app.post("/api/auth/register", (req, res) => {
//   const { username, password } = req.body;
//   // تسجله في قاعدة البيانات
//   res.json({ message: "User registered" });
// });


// // إذا بدك تضيف تحويلات لاحقاً
// app.use('/api/transfers', require('./routes/transferRoutes'));

// module.exports = app;
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// تحميل المتغيرات من ملف .env
dotenv.config();

// الاتصال بقاعدة البيانات
connectDB();

const app = express();

// ميدل وير
app.use(cors());
app.use(express.json()); // ضروري لفهم body بصيغة JSON

// ربط مسارات المصادقة (تسجيل، دخول، رصيد)
app.use('/api/auth', require('./routes/authRoutes'));

// ربط مسارات تحويل الرصيد
app.use('/api/transfers', require('./routes/transferRoutes'));

// مسار تجريبي اختياري
app.get('/', (req, res) => {
  res.send('🎉 API is working يا أبو عجاج!');
});

module.exports = app;
