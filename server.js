const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

let activeUsers = {};

app.get('/update', (req, res) => {
    const { data } = req.query;
    if (!data) return res.status(400).send('Missing data');

    try {
        const parsed = JSON.parse(decodeURIComponent(data));
        const username = parsed.local_player?.name;
        if (username) {
            activeUsers[username] = Date.now();
            // Clean up users inactive for >5 minutes
            for (let user in activeUsers) {
                if (Date.now() - activeUsers[user] > 5 * 60 * 1000) {
                    delete activeUsers[user];
                }
            }
        }
        res.json(Object.keys(activeUsers));
    } catch(e) {
        res.status(400).send('Invalid JSON');
    }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));