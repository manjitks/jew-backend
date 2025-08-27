const { readData } = require("../utils/dataUtils");

const getThemes = () => {
  return readData("themes.json", []);
};

const handleContactSubmission = ({ name, email, message }) => {
  // In a real app, this would send an email or save to a database.
  // For now, we just log it.
  console.log(
    "--- New Contact Form Submission ---",
    { name, email, message },
    "-----------------------------------"
  );
  return {
    message: "Thank you for your message. We will get back to you shortly.",
  };
};

module.exports = { getThemes, handleContactSubmission };
