var express = require("express");
var router = express.Router();
const db = require("../conf/database");

/* GET home page. */
router.get("/", async function (req, res, next) {
  try {
    const [posts] = await db.query(`
  SELECT post.*, user.username
  FROM post
  JOIN user ON post.user_id = user.user_id
  ORDER BY post.created_at DESC
`);
    res.render("index", {
      title: "CSC 317 App",
      posts,
      messages: req.flash(),
    });
  } catch (err) {
    next(err);
  }
});

router.get("/login", function (req, res, next) {
  res.render("login", { title: "Login Page" });
});

router.get("/registration", function (req, res, next) {
  res.render("registration", {
    title: "Registration Page",
    js: ["registration.js"],
  });
});

router.get("/postvideo", function (req, res, next) {
  res.render("postvideo", { title: "Post Video Page" });
});

router.get("/viewpost", async (req, res, next) => {
  try {
    let postId = req.query.post_id;

    if (!postId) {
      const [latest] = await db.query(`
        SELECT post_id FROM post ORDER BY created_at DESC LIMIT 1
      `);

      if (latest.length === 0) {
        return res.send("No posts available yet.");
      }

      postId = latest[0].post_id;
    }

    const [rows] = await db.query(`
      SELECT post.*, user.username,
             DATE_FORMAT(post.created_at, '%a, %b %e, %Y') AS formatted_date
      FROM post
      JOIN user ON post.user_id = user.user_id
      WHERE post.post_id = ?
    `, [postId]);

    if (rows.length === 0) {
      return res.status(404).send("Post not found");
    }

    const post = rows[0];

    const [comments] = await db.query(`
      SELECT comment.*, user.username
      FROM comment
      JOIN user ON comment.user_id = user.user_id
      WHERE comment.post_id = ?
      ORDER BY comment.created_at DESC
    `, [postId]);

    const [likeCount] = await db.query(`
      SELECT COUNT(*) AS likes FROM likes WHERE post_id = ?
    `, [postId]);

    let userLiked = false;
    if (req.session.user) {
      const [alreadyLiked] = await db.query(`
        SELECT 1 FROM likes WHERE post_id = ? AND user_id = ?
      `, [postId, req.session.user.user_id]);
      userLiked = alreadyLiked.length > 0;
    }

    res.render("viewpost", {
      post,
      comments,
      likes: likeCount[0].likes,
      userLiked,
      user: req.session.user
    });
  } catch (err) {
    next(err);
  }
});


module.exports = router;
