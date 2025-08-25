
const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (user) => {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

exports.register = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'البريد مستخدم مسبقاً' });

    const user = await User.create({ fullName, email, password });
    res.status(201).json({
      token: generateToken(user),
      user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !user.isActive) return res.status(401).json({ message: 'الحساب غير موجود أو غير مفعل' });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: 'كلمة المرور خاطئة' });

    res.json({
      token: generateToken(user),
      user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// exports.register = (req, res) => {
//   res.json({ message: 'تم التسجيل بنجاح (تجريبياً)' });
// };

// exports.login = (req, res) => {
//   res.json({ message: 'تم تسجيل الدخول (تجريبياً)' });
// };
