import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Not Authorized. Login Again"
        });
    }

    try {
        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // ✅ attach user id
        req.user = { id: decoded.id };

        next();
    } catch (error) {
        console.log("Auth Error:", error.message);
        return res.status(401).json({
            success: false,
            message: "Invalid or Expired Token"
        });
    }
};

export default authMiddleware;
