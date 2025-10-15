const User = require('../models/User');

exports.getUser = async (req, res) => {
    const userId = req.id;
    try {
        const user = await User.findById(userId,"-password");

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json({message: "User successfully login",user});
    } catch (error) {
        console.error("Error fetching user:", error);
        return res.status(500).json({ message: "Server error" });
    }
};
