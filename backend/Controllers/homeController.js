const home = async (req, res) => {
    res.send(`Welcome user ${req.user.id} with role ${req.user.role}`);
};
module.exports = { home };