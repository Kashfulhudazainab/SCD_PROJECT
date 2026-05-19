const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    username: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    selectedTheme: {
      type: String,
      enum: ['dark', 'light', 'ocean', 'forest', 'sunset'],
      default: 'dark',
    },
    projects: [
      {
        repoId: Number,
        name: String,
        description: String,
        htmlUrl: String,
        homepage: String,
        language: String,
        stars: Number,
        forks: Number,
        topics: [String],
      },
    ],
    skills: [String],
    generatedHtml: {
      type: String,
    },
    customBio: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Portfolio', portfolioSchema);
