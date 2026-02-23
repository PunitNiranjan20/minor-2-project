import mongoose from "mongoose";

import Confession from "../models/Confession.js";

export const createConfession = async (req, res, next) => {
  try {
    const confession = await Confession.create({
      content: req.body.content,
      author: req.user._id,
    });

    const populated = await confession.populate("author", "name email followers");

    return res.status(201).json({ confession: populated });
  } catch (error) {
    return next(error);
  }
};

export const getConfessions = async (_req, res, next) => {
  try {
    const confessions = await Confession.find()
      .populate("author", "name email followers")
      .sort({ createdAt: -1 });

    return res.status(200).json({ confessions });
  } catch (error) {
    return next(error);
  }
};

export const deleteConfession = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid confession id" });
    }

    const confession = await Confession.findById(id);
    if (!confession) {
      return res.status(404).json({ message: "Confession not found" });
    }

    if (confession.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can only delete your own confessions" });
    }

    await confession.deleteOne();
    return res.status(200).json({ message: "Confession deleted" });
  } catch (error) {
    return next(error);
  }
};

export const toggleLikeConfession = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid confession id" });
    }

    const confession = await Confession.findById(id).populate("author", "name email followers");
    if (!confession) {
      return res.status(404).json({ message: "Confession not found" });
    }

    const userId = req.user._id.toString();
    const liked = confession.likes.some((likeId) => likeId.toString() === userId);

    if (liked) {
      confession.likes = confession.likes.filter((likeId) => likeId.toString() !== userId);
    } else {
      confession.likes.push(req.user._id);
    }

    await confession.save();

    return res.status(200).json({
      confession,
      liked: !liked,
      likesCount: confession.likes.length,
    });
  } catch (error) {
    return next(error);
  }
};
