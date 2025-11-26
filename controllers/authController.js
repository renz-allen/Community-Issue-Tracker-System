const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const User = require('../models/User');
const UserRepository = require('../repositories/UserRepository');

exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const hashed = bcrypt.hashSync(password, 10);

        const user = new User(null, name, email, hashed, "user");
        const id = await UserRepository.create(user);

        res.json({ id, name, email });
    } catch (err) {
        res.json({ error: err.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await UserRepository.findByEmail(email);
        if (!user) return res.json({ error: "User not found" });

        const valid = bcrypt.compareSync(password, user.password);
        if (!valid) return res.json({ error: "Wrong password" });

        const token = jwt.sign({ id: user.id }, "secret123", { expiresIn: "1d" });
        res.json({ token });

    } catch (err) {
        res.json({ error: err.message });
    }
};
