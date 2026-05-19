const mongoose = require('mongoose');

const repoSchema = new mongoose.Schema(
  {
    repoId: {
      type: Number,
      required: true,
      unique: true,
    },
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    ownerUsername: {
      type: String,
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
    },
    fullName: {
      type: String,
    },
    description: {
      type: String,
    },
    htmlUrl: {
      type: String,
    },
    homepage: {
      type: String,
    },
    language: {
      type: String,
    },
    stars: {
      type: Number,
      default: 0,
    },
    forks: {
      type: Number,
      default: 0,
    },
    watchers: {
      type: Number,
      default: 0,
    },
    isFork: {
      type: Boolean,
      default: false,
    },
    topics: [String],
    fetchedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Repo', repoSchema);
