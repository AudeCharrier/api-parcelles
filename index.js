require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT;

const parcelles = [
	{
		id: 1,
		nom: "Champ du Nord",
		culture: "Blé",
		surface: 5.2,
		etat: "En croissance",
		derniere_maj: "1600-05-12",
	},
	{
		id: 2,
		nom: "Les Hauts",
		culture: "Orge",
		surface: 3.8,
		etat: "Semée",
		derniere_maj: "1600-05-10",
	},
	{
		id: 3,
		nom: "Le Colombier",
		culture: "Mais",
		surface: 2.8,
		etat: "Semée",
		derniere_maj: "1600-05-08",
	},
	{
		id: 4,
		nom: "La Petite Plaine",
		culture: "blabla",
		surface: 4.1,
		etat: "En croissance",
		derniere_maj: "1600-05-11",
	},
	{
		id: 5,
		nom: "Champs du Sud",
		culture: "Blé",
		surface: 6.0,
		etat: "Au repos",
		derniere_maj: "1600-05-05",
	},
	{
		id: 6,
		nom: "Les Vallons",
		culture: "Orge",
		surface: 3.5,
		etat: "Semée",
		derniere_maj: "1600-05-09",
	},
];

app.use(cors("*"));
app.get("/api/parcelles", (req, res) => {
	res.json(parcelles);
});

app.listen(port, () => {
	console.log(`Server is running on http://localhost:${port}`);
});
