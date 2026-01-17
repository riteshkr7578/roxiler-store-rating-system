const app = require("./src/app");
const PORT = process.env.PORT || 5000;
const db = require("./src/config/db");


db.query("SELECT 1", (err) => {
  if (err) console.log("DB Error", err);
  else console.log("MySQL Connected");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
