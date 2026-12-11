import {
  Box,
  Button,
  TextField,
  Typography,
  Snackbar,
  Alert,
  InputAdornment,
} from "@mui/material";
import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  PersonOutline,
  EmailOutlined,
  MessageOutlined,
  CheckCircleOutline,
} from "@mui/icons-material";
import "./Contact.scss";
import sendEmail from "../../components/utilities/sendEmail/SendEmail";
import { PageFrame } from "../../components/pageFrame/PageFrame";
import { PageHeader } from "../../components/pageFrame/PageHeader";
import { bodySx, font, panelSx, textLinkSx } from "../../components/pageFrame/styles";
import { profile } from "../../data/profile";
import { usePageTitle } from "../../hooks/usePageTitle";

const formVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, staggerChildren: 0.06 },
  },
};

const fieldVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

const labelSx = {
  color: "tertiary.main",
  fontWeight: 700,
  fontFamily: font,
  "&.Mui-focused": { color: "tertiary.main" },
  "&.MuiInputLabel-shrink": {
    backgroundColor: "#132e4d",
    px: 0.6,
    borderRadius: "4px",
  },
};

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    backgroundColor: "#f7f4ef",
    borderRadius: "12px",
    fontFamily: font,
    "& fieldset": { borderColor: "rgba(191, 161, 129, 0.45)" },
    "&:hover fieldset": { borderColor: "#BFA181" },
    "&.Mui-focused fieldset": { borderColor: "#178582" },
  },
  "& .MuiInputBase-input": {
    color: "rgba(0, 0, 0, 0.87)",
    fontFamily: font,
    fontWeight: 600,
  },
};

function validateField(name, value) {
  switch (name) {
    case "firstname":
      if (!value.trim()) return "First name is required";
      if (value.trim().length < 2) return "First name must be at least 2 characters";
      return "";
    case "lastname":
      if (!value.trim()) return "Last name is required";
      if (value.trim().length < 2) return "Last name must be at least 2 characters";
      return "";
    case "email":
      if (!value.trim()) return "Email is required";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Please enter a valid email address";
      return "";
    case "message":
      if (!value.trim()) return "Message is required";
      if (value.trim().length < 10) return "Message must be at least 10 characters";
      if (value.length > 1000) return "Message must not exceed 1000 characters";
      return "";
    default:
      return "";
  }
}

function Contact() {
  usePageTitle("Contact");
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({
    firstname: "",
    lastname: "",
    email: "",
    message: "",
  });
  const [touched, setTouched] = useState({
    firstname: false,
    lastname: false,
    email: false,
    message: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({
    open: false,
    type: "success",
    message: "",
  });
  const [isSuccess, setIsSuccess] = useState(false);
  const formRef = useRef(null);

  const handleInput = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const allTouched = {
      firstname: true,
      lastname: true,
      email: true,
      message: true,
    };
    setTouched(allTouched);

    const newErrors = {
      firstname: validateField("firstname", formData.firstname),
      lastname: validateField("lastname", formData.lastname),
      email: validateField("email", formData.email),
      message: validateField("message", formData.message),
    };
    setErrors(newErrors);

    if (Object.values(newErrors).some((error) => error !== "")) {
      setSubmitStatus({
        open: true,
        type: "error",
        message: "Please fix the errors in the form",
      });
      return;
    }

    setIsSuccess(false);
    setIsSubmitting(true);
    try {
      await sendEmail(formData);
      setIsSuccess(true);
      setFormData({ firstname: "", lastname: "", email: "", message: "" });
      setTouched({ firstname: false, lastname: false, email: false, message: false });
      setErrors({ firstname: "", lastname: "", email: "", message: "" });
      setSubmitStatus({
        open: true,
        type: "success",
        message: "Message sent successfully! I'll get back to you soon.",
      });
    } catch (error) {
      setSubmitStatus({
        open: true,
        type: "error",
        message: "Failed to send message. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const sharedFieldProps = {
    required: true,
    fullWidth: true,
    onChange: handleInput,
    onBlur: handleBlur,
    InputLabelProps: { sx: labelSx },
    sx: fieldSx,
  };

  return (
    <PageFrame>
      <Box className="contact-page">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "minmax(0, 0.9fr) minmax(0, 1.1fr)" },
            gap: { xs: 4, md: 6 },
            alignItems: "start",
          }}
        >
          <Box>
            <PageHeader
              eyebrow="Contact"
              title="Get in touch"
              lede="Need a website or have a proposal? Fill out the form to get in touch. Hiring teams can reach me here or on LinkedIn."
            />
            <Box sx={{ ...panelSx, p: 2.5, display: "flex", flexDirection: "column", gap: 1.25 }}>
              <Typography sx={{ ...bodySx, color: "#d7e3ea" }}>
                {profile.title} at the {profile.employer}
              </Typography>
              <Typography sx={bodySx}>{profile.location}</Typography>
              <Box sx={{ display: "flex", gap: 2.5, mt: 0.5 }}>
                <Box component="a" href={profile.linkedin} target="_blank" rel="noopener noreferrer" sx={textLinkSx}>
                  LinkedIn
                </Box>
                <Box component="a" href={profile.github} target="_blank" rel="noopener noreferrer" sx={textLinkSx}>
                  GitHub
                </Box>
              </Box>
            </Box>
          </Box>

          <Box
            ref={formRef}
            component={motion.div}
            variants={formVariants}
            initial="visible"
            animate="visible"
            sx={{ ...panelSx, p: { xs: 2, sm: 3 }, position: "relative" }}
          >
            {isSuccess && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.25,
                  mb: 2,
                  color: "secondary.main",
                }}
              >
                <CheckCircleOutline />
                <Typography sx={{ fontFamily: font, fontWeight: 700, color: "secondary.main" }}>
                  Message sent. I'll get back to you soon.
                </Typography>
              </Box>
            )}
            <Box
              component="form"
              onSubmit={handleSubmit}
              sx={{ display: "flex", flexDirection: "column", gap: 2 }}
            >
              <Box sx={{ display: "flex", gap: 1.5, flexDirection: { xs: "column", sm: "row" } }}>
                <motion.div variants={fieldVariants} style={{ flex: 1 }}>
                  <TextField
                    {...sharedFieldProps}
                    variant="outlined"
                    name="firstname"
                    label="First Name"
                    autoComplete="given-name"
                    value={formData.firstname}
                    error={touched.firstname && Boolean(errors.firstname)}
                    helperText={touched.firstname && errors.firstname}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonOutline sx={{ color: "tertiary.dark" }} />
                        </InputAdornment>
                      ),
                    }}
                  />
                </motion.div>
                <motion.div variants={fieldVariants} style={{ flex: 1 }}>
                  <TextField
                    {...sharedFieldProps}
                    variant="outlined"
                    name="lastname"
                    label="Last Name"
                    autoComplete="family-name"
                    value={formData.lastname}
                    error={touched.lastname && Boolean(errors.lastname)}
                    helperText={touched.lastname && errors.lastname}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonOutline sx={{ color: "tertiary.dark" }} />
                        </InputAdornment>
                      ),
                    }}
                  />
                </motion.div>
              </Box>
              <motion.div variants={fieldVariants}>
                <TextField
                  {...sharedFieldProps}
                  variant="outlined"
                  name="email"
                  label="Email Address"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  error={touched.email && Boolean(errors.email)}
                  helperText={touched.email && errors.email}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailOutlined sx={{ color: "tertiary.dark" }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </motion.div>
              <motion.div variants={fieldVariants}>
                <TextField
                  {...sharedFieldProps}
                  variant="outlined"
                  name="message"
                  label="Your Message"
                  value={formData.message}
                  error={touched.message && Boolean(errors.message)}
                  helperText={
                    touched.message && errors.message
                      ? errors.message
                      : `${formData.message.length}/1000 characters`
                  }
                  multiline
                  rows={5}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start" sx={{ alignSelf: "flex-start", mt: 1.5 }}>
                        <MessageOutlined sx={{ color: "tertiary.dark" }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </motion.div>
              <motion.div variants={fieldVariants}>
                <Button
                  variant="contained"
                  type="submit"
                  disabled={isSubmitting}
                  fullWidth
                  sx={{
                    py: 1.3,
                    fontSize: "1.05rem",
                    fontWeight: 800,
                    fontFamily: font,
                    borderRadius: "12px",
                    color: "#0A1828",
                    backgroundColor: "tertiary.main",
                    boxShadow: "none",
                    "&:hover": { backgroundColor: "tertiary.dark", boxShadow: "none" },
                    "&:disabled": { backgroundColor: "tertiary.dark", color: "rgba(10,24,40,0.6)" },
                  }}
                >
                  {isSubmitting ? "Sending..." : "Send message"}
                </Button>
              </motion.div>
            </Box>
          </Box>
        </Box>
        <Snackbar
          open={submitStatus.open}
          autoHideDuration={6000}
          onClose={() => setSubmitStatus((prev) => ({ ...prev, open: false }))}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            onClose={() => setSubmitStatus((prev) => ({ ...prev, open: false }))}
            severity={submitStatus.type}
            variant="filled"
            sx={{ width: "100%", borderRadius: "12px", fontFamily: font }}
          >
            {submitStatus.message}
          </Alert>
        </Snackbar>
      </Box>
    </PageFrame>
  );
}

export default Contact;
