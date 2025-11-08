const express = require("express");
const routes = require("./routes/routes.js");
const app = express();
const PORT = 3001;
const path = require("path");

app.set("view engine" , "ejs");
app.set("views" , "./views");
app.use(express.static(path.join(__dirname , "public")));
app.use(express.urlencoded({extended: true}));

app.use(routes);

app.listen(PORT , () => {
    console.log(`http://localhost:${PORT}`);
})