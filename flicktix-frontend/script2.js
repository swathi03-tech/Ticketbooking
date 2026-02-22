const crypto = require('crypto'); // Import crypto for generating keys

// Function to generate a secure random key
function generateVerificationKey() {
    return crypto.randomBytes(20).toString('hex'); // 20 bytes = 40-character key
}

// Register User with Verification Key
app.post('/signup', async (req, res) => {
    const { name, email, password } = req.body;

    try {
        if (await User.findOne({ email })) {
            return res.status(400).json({ message: "User already exists!" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const verificationKey = generateVerificationKey(); // Generate a key

        const newUser = new User({ name, email, password: hashedPassword, verificationKey });
        await newUser.save();

        res.json({ message: "User registered! Use the verification key to activate your account.", verificationKey });
    } catch (error) {
        res.status(500).json({ message: "Server error!" });
    }
});
