// middleware/authorize.js

/**
 * Authorization middleware
 * @param {"admin"|"adminSelf"|"adminDoctor"|"adminPatient"} type
 */
function authorize(type) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const userRole = req.user.role;

    switch (type) {
      // 1️⃣ Admin only
      case "admin":
        if (userRole !== "admin") {
          return res.status(403).json({ message: "Forbidden: Admins only" });
        }
        break;

      // 2️⃣ Admin or self
      case "adminSelf":
        if (userRole === "admin") break; // admin bypass
        // check if route has :id param
        if (req.params.id && req.params.id === req.user._id.toString()) break;
        // allow /me route
        if (req.path === "/me") break;
        return res
          .status(403)
          .json({ message: "Forbidden: Admin or self only" });

      // 3️⃣ Admin or doctor
      case "adminDoctor":
        if (userRole !== "admin" && userRole !== "doctor") {
          return res
            .status(403)
            .json({ message: "Forbidden: Admin or doctor only" });
        }
        break;

      // 4️⃣ Admin or patient
      case "adminPatient":
        if (userRole !== "admin" && userRole !== "patient") {
          return res
            .status(403)
            .json({ message: "Forbidden: Admin or patient only" });
        }
        break;

      default:
        return res
          .status(500)
          .json({ message: "Authorization type not configured" });
    }

    next();
  };
}

module.exports = authorize;
