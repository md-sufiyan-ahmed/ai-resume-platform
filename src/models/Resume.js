const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
    {

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        name: {
            type: String,
            required: true
        },

        email: {
            type: String,
            required: true
        },

        phone: {
            type: String,
            required: true
        },

        education: [
            {
                degree: String,
                institution: String,
                field: String,
                graduationYear: String
            }
        ],

        skills: [String],

        projects: [
            {
                name: String,
                description: String,
                technologies: [String]
            }
        ],

        experience: [
            {
                company: String,
                role: String,
                duration: String
            }
        ]
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Resume", resumeSchema);