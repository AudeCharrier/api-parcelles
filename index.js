const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT;

const parcellesData = [
	{
		name: "gjfkfl",
		surface: 1254,
	},
	{
		name: "gjfkfl",
		surface: 1254,
	},
];

app.use(cors("*"));
app.get("/", (req, res) => {
	res.json({ parcellesData });
});

app.listen(port, () => {
	console.log(`Server is running on http://localhost:${port}`);
});
