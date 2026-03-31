const validateContact = (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email and message are required",
      });
    }

    next(); 
  } catch (error) {
    console.error("Validation Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Validation Error",
    });
  }
};

export default validateContact;