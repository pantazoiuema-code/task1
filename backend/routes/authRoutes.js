import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { fullName, telephone, email, password, confirmPassword } = req.body;

    if (!fullName || !telephone || !email || !password) {
      return res.status(400).json({ message: 'Toate câmpurile sunt obligatorii.' });
    }
    if (confirmPassword && password !== confirmPassword) {
      return res.status(400).json({ message: 'Parolele nu coincid.' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Există deja un cont cu acest email.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      fullName,
      telephone,
      email,
      password: hashedPassword
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        telephone: user.telephone,
        email: user.email,
        subscribers: user.subscribers,
        avatar: user.avatar
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Eroare la înregistrare.', error: error.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Email sau parolă incorectă.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Email sau parolă incorectă.' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        telephone: user.telephone,
        email: user.email,
        subscribers: user.subscribers,
        avatar: user.avatar
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Eroare la autentificare.', error: error.message });
  }
});

router.get('/me', protect, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Eroare la preluarea profilului.' });
  }
});

router.put('/me', protect, async (req, res) => {
  try {
    const { fullName, telephone } = req.body;
    const updatedUser = await User.findByIdAndUpdate(
      req.userId,
      { fullName, telephone },
      { new: true }
    ).select('-password');

    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: 'Eroare la actualizarea profilului.' });
  }
});

export default router;