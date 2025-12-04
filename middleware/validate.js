const db = require("../conf/database");

module.exports = {
  doesUsernameExist: async function (req, res, next) {
        var { username } = req.body;
        var [rows, _] = await db.query('select user_id from user where username=?;', [username]);
        if (rows && rows.length > 0) {
            req.flash("error", `The username, ${username} already exists!`);
            return req.session.save((err) => {
                return res.redirect('/registration');
            });
        } else {
            next()
        }
    },
    doesEmailExist: async function (req, res, next) {
        var { email } = req.body;
        var [rows, _] = await db.query('select user_id from user where email=?;', [email]);
        if (rows && rows.length > 0) {
            req.flash("error", `The email, ${email} already exists!`);
            return req.session.save((err) => {
                return res.redirect('/registration');
            });
        } else {
            next()
        }
    },

  validateUsername: async function (req, res, next) {
    const { username } = req.body;
    const usernameRegex = /^[A-Za-z][A-Za-z0-9]{2,}$/;

    if (!usernameRegex.test(username)) {
      req.flash(
        "error",
        "Invalid username: must be at least 3 characters, start with a letter, and be alphanumeric."
      );
      return req.session.save(() => res.redirect("/registration"));
    }
    next();
  },

  validateEmail: async function (req, res, next) {
    const { email } = req.body;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      req.flash("error", "Please enter a valid email address.");
      return req.session.save(() => res.redirect("/registration"));
    }
    next();
  },

  validatePassword: async function (req, res, next) {
    const { password, cpassword } = req.body;
    const passwordRules = [
      { test: /.{8,}/, message: "Password must be at least 8 characters." },
      {
        test: /[A-Z]/,
        message: "Password must contain at least one uppercase letter.",
      },
      { test: /[0-9]/, message: "Password must contain at least one number." },
      {
        test: /[!*\-+\/$%&@^~[\]]/,
        message: "Password must contain at least one special character.",
      },
    ];

    for (const rule of passwordRules) {
      if (!rule.test.test(password)) {
        req.flash("error", rule.message);
        return req.session.save(() => res.redirect("/registration"));
      }
    }

    if (password !== cpassword) {
      req.flash("error", "Passwords do not match.");
      return req.session.save(() => res.redirect("/registration"));
    }

    next();
  },
};
