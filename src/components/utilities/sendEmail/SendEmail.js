import emailjs from "@emailjs/browser";

export default function sendEmail(formData) {
  const serviceId = process.env.REACT_APP_EMAIL_SERVICE_ID;
  const templateId = process.env.REACT_APP_EMAIL_TEMPLATE_ID;
  const publicKey = process.env.REACT_APP_EMAIL_PUBLIC_KEY;

  const templateParams = {
    from_name: formData.firstname + " " + formData.lastname,
    email: formData.email,
    to_name: "Abiodun Oladoyin",
    message: formData.message,
  };

  return emailjs.send(serviceId, templateId, templateParams, publicKey);
}
