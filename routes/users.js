var express = require("express");
var router = express.Router();
const {
  doesUsernameExist,
  doesEmailExist,
  validatePassword,
  validateUsername,
  validateEmail,
} = require("../middleware/validate");
const db = require("../conf/database");
const bcrypt = require("bcrypt");
const multer = require("multer");
const path = require("path");

// Configure upload destination
const storage = multer.diskStorage({
  destination: path.join(__dirname, "../public/videos"),
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

router.get("/registration", function (req, res, next) {
  if (req.session.user) {
    return res.redirect("/");
  }
  res.render("registration", {
    messages: req.flash(),
  });
});

/* GET users listing. */
router.post(
  "/registration",
  validateUsername,
  validatePassword,
  validateEmail,
  doesUsernameExist,
  doesEmailExist,
  async function (req, res, next) {
    var { username, email, password, cpassword } = req.body;
    try {
      const hashedPassword = await bcrypt.hash(password, 3);
      var [resultObject, _] = await db.query(
        `INSERT INTO user(username, email, password_hash) VALUES(?,?,?);`,
        [username, email, hashedPassword]
      );
      if (resultObject && resultObject.affectedRows) {
        return req.session.save((err) => {
          return res.redirect("/login");
        });
      } else {
        return req.session.save((err) => {
          req.flash("error", `Account creation failed!`);
          return res.redirect("/registration");
        });
      }
    } catch (err) {
      next(err);
    }
  }
);

router.get("/login", (req, res, next) => {
  if (req.session.user) {
    return res.redirect("/");
  }
  res.render("login", { messages: req.flash() });
});

router.post("/login", async (req, res, next) => {
  const { username, password } = req.body;

  try {
    const [rows, _] = await db.query(
      "SELECT user_id, username, password_hash FROM user WHERE username = ?",
      [username]
    );

    if (rows.length === 1) {
      const user = rows[0];
      const isMatch = await bcrypt.compare(password, user.password_hash);

      if (isMatch) {
        // Save user info to session
        req.session.user = {
          user_id: user.user_id,
          username: user.username,
        };
        return req.session.save((err) => {
          return res.redirect("/");
        });
      }
    }

    // If credentials invalid
    req.flash("error", "Invalid username or password.");
    return req.session.save(() => res.redirect("/login"));
  } catch (err) {
    next(err);
  }
});

router.post("/postvideo", upload.single("video"), async (req, res, next) => {
  if (!req.session.user) {
    req.flash("error", "You must be logged in to post a video.");
    return res.redirect("/login");
  }

  const { title, description, terms } = req.body;

  if (!terms) {
    req.flash("error", "You must accept the Use Policy to post.");
    return res.redirect("/postvideo");
  }

  if (!req.file) {
    req.flash("error", "Please upload a video file.");
    return res.redirect("/postvideo");
  }

  try {
    const [result] = await db.query(
      `INSERT INTO post (user_id, video_path, title, description) VALUES (?, ?, ?, ?)`,
      [req.session.user.user_id, req.file.filename, title, description]
    );

    req.flash("success", "Video uploaded successfully!");
    res.redirect("/");
  } catch (err) {
    next(err);
  }
});

router.get("/logout", (req, res, next) => {
  req.session.destroy((err) => {
    if (err) {
      return next(err);
    }
    res.redirect("/");
  });
});

router.get("/profile", async (req, res, next) => {
  if (!req.session.user) {
    req.flash("error", "You must be logged in to view your profile.");
    return res.redirect("/login");
  }

  try {
    const [rows] = await db.query(
      "SELECT username, email, user_id FROM user WHERE user_id = ?",
      [req.session.user.user_id]
    );

    if (rows.length === 1) {
      const userData = rows[0];

      const [userPosts] = await db.query(
        `SELECT post_id, title, video_path FROM post WHERE user_id = ? ORDER BY created_at DESC`,
        [req.session.user.user_id]
      );

      res.render("profile", {
        title: "Your Profile",
        user: userData,
        posts: userPosts // ✅ send posts to the view
      });
    } else {
      req.flash("error", "User not found.");
      res.redirect("/");
    }
  } catch (err) {
    next(err);
  }
});

router.post("/like", async (req, res, next) => {
  if (!req.session.user) return res.redirect("/login");

  try {
    await db.query(
      `INSERT IGNORE INTO likes (user_id, post_id) VALUES (?, ?)`,
      [req.session.user.user_id, req.body.post_id]
    );
    res.redirect("/viewpost?post_id=" + req.body.post_id);
  } catch (err) {
    next(err);
  }
});

router.post("/comment", async (req, res, next) => {
  if (!req.session.user) return res.redirect("/login");

  try {
    await db.query(
      `INSERT INTO comment (user_id, post_id, content) VALUES (?, ?, ?)`,
      [req.session.user.user_id, req.body.post_id, req.body.content]
    );
    res.redirect("/viewpost?post_id=" + req.body.post_id);
  } catch (err) {
    next(err);
  }
});

router.get("/editpost/:id", async (req, res, next) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM post WHERE post_id = ? AND user_id = ?",
      [req.params.id, req.session.user.user_id]
    );

    if (rows.length === 0) {
      return res.status(403).send("Unauthorized or post not found.");
    }

    res.render("editpost", { post: rows[0] });
  } catch (err) {
    next(err);
  }
});

router.post("/editpost/:id", async (req, res, next) => {
  const { title, description } = req.body;

  try {
    await db.query(
      "UPDATE post SET title = ?, description = ? WHERE post_id = ? AND user_id = ?",
      [title, description, req.params.id, req.session.user.user_id]
    );
    res.redirect("/users/profile");
  } catch (err) {
    next(err);
  }
});

router.post("/deletepost/:id", async (req, res, next) => {
  try {
    const postId = req.params.id;
    const userId = req.session.user.user_id;

    // Delete related comments
    await db.query("DELETE FROM comment WHERE post_id = ?", [postId]);

    // Delete related likes (optional if you have a `likes` table)
    await db.query("DELETE FROM likes WHERE post_id = ?", [postId]);

    // Then delete the post
    await db.query("DELETE FROM post WHERE post_id = ? AND user_id = ?", [
      postId,
      userId,
    ]);

    res.redirect("/users/profile");
  } catch (err) {
    next(err);
  }
});

module.exports = router;
