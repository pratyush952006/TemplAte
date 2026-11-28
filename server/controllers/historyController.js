const { db } = require('../config/db');

exports.getUserHistory = async (req, res) => {
  try {
    const history = await db.history.findByUser(req.user.id || req.user._id);
    res.status(200).json({
      success: true,
      data: history
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.deleteHistoryItem = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await db.history.delete(id, req.user.id || req.user._id);
    res.status(200).json({
      success: true,
      deleted
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
