
"use server";

import * as z from "zod";

const formSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  email: z.string().email(),
  phone: z.string(),
  role: z.enum(["parent", "student", "alumni", "faculty", "other"]),
  message: z.string(),
});

export type ContactFormData = z.infer<typeof formSchema>;

export async function submitContactForm(data: ContactFormData) {
  console.log("Received contact form submission:", data);

  try {
    const formData = new FormData();
    formData.append("name", data.firstName);
    formData.append("lastName", data.lastName);
    formData.append("email", data.email);
    formData.append("mobile", data.phone);
    formData.append("role", data.role);
    formData.append("message", data.message);
    formData.append("time", new Date().toUTCString());
    
    const response = await fetch(
        "https://script.google.com/macros/s/AKfycby1fM4YZ9eyDcAtEYr_65fh5wOKSzp3SMvo-msrzzDH0X84LITAM38Q5iRBSwy3btI/exec",
        {
          method: "POST",
          body: formData,
        }
    );

    if (response.ok) {
        return { success: true };
    } else {
        const errorData = await response.json().catch(() => ({})); // Gracefully handle non-json responses
        return { success: false, message: errorData.error || "Failed to submit to Google Sheet. The endpoint responded with an error." };
    }
  } catch (error) {
      console.error("Error submitting contact form:", error);
      let message = "An unknown error occurred.";
      if (error instanceof Error) {
          message = error.message;
      }
      return { success: false, message: `Failed to send message. Please try again. Error: ${message}` };
  }
}
