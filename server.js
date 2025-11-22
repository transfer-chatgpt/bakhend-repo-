const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Enable CORS
app.use(express.json()); // Parse JSON bodies

// POST API Endpoint
app.post('/chat', (req, res) => {
    const userMessage = req.body.message || "";
    const lowerMsg = userMessage.toLowerCase();
    let botReply = "";

    // Simple Logic
    if (lowerMsg.includes("hello")) {
        botReply = "Hi! How can I help you?";
    } else if (lowerMsg.includes("bye")) {
        botReply = "Goodbye!";
    } else {
        botReply = `I received your message: ${userMessage}`;
    }

    // Return JSON
    res.json({ reply: botReply });
});

// Start Server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
