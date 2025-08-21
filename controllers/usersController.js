const db = require("../db/queries");

async function usersGetUsername(req, res) {
    const usernames = await db.getAllUsernames();
    console.log("Usernames: ", usernames);
    res.render("index", {
        title: "All usernames",
        users: usernames
    });
};

async function createUsernameGet(req, res) {
    res.render("newUsername", {
        title: "New username",
    });
};

async function createUsernamePost(req, res){
    const { userName } = req.body;
    await db.insertUsername(userName);
    res.redirect("/");
}

module.exports = {
    usersGetUsername,
    createUsernameGet,
    createUsernamePost
}