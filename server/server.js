
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5003;

// Middleware
app.use(express.json());

app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"]
}));

// MongoDB Connection
mongoose.connect("mongodb://localhost:27017/studyplanner")
.then(() => {
    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch((error) => {
    console.log("MongoDB connection error:", error.message);
});


// ================= USER SCHEMA =================

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
});

const User = mongoose.model("User", userSchema);


// Health Check
app.get("/", (req, res) => {
    res.send("Smart Study Planner is running successfully!");
});


// Add User
app.post("/users", async (req, res) => {
    try {
        const user = new User(req.body);
        const result = await user.save();

        res.status(201).json({
            message: "User registered successfully",
            user: {
                _id: result._id,
                name: result.name,
                email: result.email
            }
        });

    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});


// Fetch All Users
app.get("/users", async (req, res) => {
    try {
        const output = await User.find().select("-password");
        res.json(output);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// Fetch User by ID
app.get("/users/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select("-password");

        if (!user) {
            return res.status(404).json({
                error: "User not found"
            });
        }

        res.json(user);

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


// Delete User
app.delete("/users/:id", async (req, res) => {
    try {
        const result = await User.findByIdAndDelete(req.params.id);

        if (!result) {
            return res.status(404).json({
                error: "User not found"
            });
        }

        res.json({
            message: "User deleted successfully"
        });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


// ================= SESSION SCHEMA =================

const sessionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    subject: {
        type: String,
        required: true
    },

    topic: {
        type: String,
        required: true
    },

    date: {
        type: Date,
        required: true
    },

    duration: {
        type: Number,
        required: true
    },

    reminder: {
        type: Boolean,
        default: false
    },

    status: {
        type: String,
        default: "Pending"
    }
});

const Session = mongoose.model("Session", sessionSchema);


// Add Study Session
app.post("/sessions", async (req, res) => {
    try {
        const { userId, subject, topic, date, duration, reminder } = req.body;

        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                error: "Please select a valid user"
            });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                error: "Selected user does not exist"
            });
        }

        const session = new Session({
            userId,
            subject,
            topic,
            date,
            duration,
            reminder
        });

        const result = await session.save();

        res.status(201).json({
            message: "Session added successfully",
            session: result
        });

    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});


// Fetch All Sessions
app.get("/sessions", async (req, res) => {
    try {
        const output = await Session.find();
        res.json(output);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// Fetch Sessions by User ID
app.get("/sessions/user/:userId", async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.userId)) {
            return res.status(400).json({
                error: "Invalid user ID"
            });
        }

        const output = await Session.find({
            userId: req.params.userId
        });

        res.json(output);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// Fetch Session by ID
app.get("/sessions/:id", async (req, res) => {
    try {
        const session = await Session.findById(req.params.id);

        if (!session) {
            return res.status(404).json({
                error: "Session not found"
            });
        }

        res.json(session);

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


// Update Study Session
app.put("/sessions/:id", async (req, res) => {
    try {
        const result = await Session.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!result) {
            return res.status(404).json({
                error: "Session not found"
            });
        }

        res.json({
            message: "Session updated successfully",
            session: result
        });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


// Delete Study Session
app.delete("/sessions/:id", async (req, res) => {
    try {
        const result = await Session.findByIdAndDelete(req.params.id);

        if (!result) {
            return res.status(404).json({
                error: "Session not found"
            });
        }

        res.json({
            message: "Session deleted successfully"
        });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


// Mark Session as Completed
app.patch("/sessions/:id", async (req, res) => {
    try {
        const result = await Session.findByIdAndUpdate(
            req.params.id,
            { status: "Completed" },
            { new: true }
        );

        if (!result) {
            return res.status(404).json({
                error: "Session not found"
            });
        }

        res.json({
            message: "Session completed successfully",
            session: result
        });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});
