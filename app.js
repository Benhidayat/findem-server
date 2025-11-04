const express = require('express');
const app = express();
const PORT = process.env.PORT;

/** ROUTES */
app.get('/', (req, res) => {
    res.send('<h1>Hello from server</h1>')
});

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});