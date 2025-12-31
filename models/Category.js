
const mongoose = require('mongoose')

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        trim: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true })

// Make category name unique per user, not globally
categorySchema.index({ name: 1, user: 1 }, { unique: true })

const Category = mongoose.model('Category', categorySchema)

module.exports = Category;
