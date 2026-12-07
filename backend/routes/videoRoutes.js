import express from 'express';
import multer from 'multer';
import path from 'path';
import Video from '../models/Video.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

router.post('/', protect, upload.single('videoFile'), async (req, res) => {
  try {
    const { videoName, description, tags } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: 'Te rugăm să încarci un fișier video.' });
    }
    if (!videoName) {
      return res.status(400).json({ message: 'Numele videoclipului este obligatoriu.' });
    }

    const parsedTags = tags
      ? tags.split(',').map(tag => tag.trim()).filter(Boolean)
      : [];

    const videoUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;

    const newVideo = await Video.create({
      title: videoName,
      description,
      tags: parsedTags,
      videoUrl,
      author: req.userId
    });

    res.status(201).json(newVideo);
  } catch (error) {
    res.status(500).json({ message: 'Eroare la încărcarea vlogului.', error: error.message });
  }
});

router.get('/my', protect, async (req, res) => {
  try {
    const videos = await Video.find({ author: req.userId }).sort({ createdAt: -1 });
    res.json(videos);
  } catch (error) {
    res.status(500).json({ message: 'Eroare la preluarea vlogurilor.' });
  }
});

router.get('/', async (req, res) => {
  try {
    const { search, tag, sort } = req.query;
    const query = {};

    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }
    if (tag) {
      query.tags = { $in: [new RegExp(tag, 'i')] };
    }

    const sortOption = sort === 'views' ? { views: -1 } : { createdAt: -1 };
    const videos = await Video.find(query).populate('author', 'fullName avatar').sort(sortOption);

    res.json(videos);
  } catch (error) {
    res.status(500).json({ message: 'Eroare la căutarea vlogurilor.' });
  }
});

router.patch('/:id/view', async (req, res) => {
  try {
    const video = await Video.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    );
    res.json(video);
  } catch (error) {
    res.status(500).json({ message: 'Eroare la actualizarea vizualizărilor.' });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    const video = await Video.findOneAndDelete({ _id: req.params.id, author: req.userId });
    if (!video) {
      return res.status(404).json({ message: 'Videoclipul nu a fost găsit.' });
    }
    res.json({ message: 'Videoclip șters cu succes.' });
  } catch (error) {
    res.status(500).json({ message: 'Eroare la ștergerea videoclipului.' });
  }
});

router.post('/:id/comment', protect, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ message: 'Comentariul nu poate fi gol.' });
    }

    const user = await User.findById(req.userId);
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: 'Videoclip negăsit.' });

    video.comments.push({
      authorName: user ? user.fullName : 'Influencer IT',
      text: text.trim()
    });

    await video.save();
    res.status(201).json(video);
  } catch (error) {
    res.status(500).json({ message: 'Eroare la adăugarea comentariului.' });
  }
});

export default router;