
const User = require('../models/User');
const Transfer = require('../models/Transfer');

exports.transferBalance = async (req, res) => {
  try {
    const { toUserId, amount } = req.body;
    const fromUserId = req.user.id; // جاي من الـ middleware الخاص بـ JWT

    if (fromUserId === toUserId) {
      return res.status(400).json({ message: 'لا يمكنك تحويل الرصيد لنفسك' });
    }

    const fromUser = await User.findById(fromUserId);
    const toUser   = await User.findById(toUserId);

    if (!toUser) return res.status(404).json({ message: 'المستخدم المستلم غير موجود' });

    if (fromUser.balance < amount) {
      return res.status(400).json({ message: 'الرصيد غير كافي' });
    }

    // خصم الرصيد من المرسل
    fromUser.balance -= amount;
    await fromUser.save();

    // إضافة الرصيد للمستلم
    toUser.balance += amount;
    await toUser.save();

    // تسجيل التحويل
    const transfer = await Transfer.create({
      from: fromUser._id,
      to: toUser._id,
      amount
    });

    res.status(201).json({ message: 'تم التحويل بنجاح', transfer });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyTransfers = async (req, res) => {
  try {
    const userId = req.user.id;

    const sent = await Transfer.find({ from: userId }).populate('to', 'fullName email');
    const received = await Transfer.find({ to: userId }).populate('from', 'fullName email');

    res.json({ sent, received });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
