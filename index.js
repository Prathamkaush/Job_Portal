import express from 'express';
import bodyParser from 'body-parser';
import session from 'express-session';
import authRoutes from "./routes/authRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";


const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Session (you can replace with JWT later)
app.use(session({
  secret: "jobportal_secret",
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 }  
}));

// Static files
app.use(express.static("public"));

// Set view engine
app.set("view engine", "ejs");

// Routes
app.use("/auth", authRoutes);
app.use("/jobs", jobRoutes);
app.use("/applications", applicationRoutes);

// Home route
app.get("/", (req, res) => {
  res.render("pages/home", { user: req.session.user || null });
});


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));