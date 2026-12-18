// "use server";

// import prisma from "@/lib/clients/prisam-client";
// import {
//   EMPTY_CONTACT_VALUES,
//   validateContactValues,
//   type ContactFormState,
//   type ContactFormValues,
// } from "@/lib/contact/contact-form";

// const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
// const RATE_LIMIT_MAX = 3;

// function readField(formData: FormData, key: string): string {
//   const value = formData.get(key);
//   return typeof value === "string" ? value.trim() : "";
// }

// export async function sendContactMessage(
//   _previous: ContactFormState,
//   formData: FormData,
// ): Promise<ContactFormState> {
//   const values: ContactFormValues = {
//     name: readField(formData, "name"),
//     email: readField(formData, "email").toLowerCase(),
//     subject: readField(formData, "subject"),
//     projectType: readField(formData, "projectType"),
//     message: readField(formData, "message"),
//   };

//   // Honeypot: real visitors never fill this hidden field. Pretend success to bots.
//   if (readField(formData, "website") !== "") {
//     return {
//       status: "success",
//       message: "Thanks! Your message is on its way.",
//       values: EMPTY_CONTACT_VALUES,
//     };
//   }

//   const fieldErrors = validateContactValues(values);
//   if (Object.keys(fieldErrors).length > 0) {
//     return {
//       status: "error",
//       message: "Please fix the highlighted fields and try again.",
//       fieldErrors,
//       values,
//     };
//   }

//   try {
//     const recent = await prisma.contactMessage.count({
//       where: {
//         email: values.email,
//         createdAt: { gte: new Date(Date.now() - RATE_LIMIT_WINDOW_MS) },
//       },
//     });

//     if (recent >= RATE_LIMIT_MAX) {
//       return {
//         status: "error",
//         message:
//           "You've sent a few messages recently. Please wait a little before sending another.",
//         values,
//       };
//     }

//     await prisma.contactMessage.create({ data: values });

//     return {
//       status: "success",
//       message: "Thanks! Your message is in. I'll get back to you soon.",
//       values: EMPTY_CONTACT_VALUES,
//     };
//   } catch {
//     return {
//       status: "error",
//       message: "Something went wrong on our side. Please try again in a moment.",
//       values,
//     };
//   }
// }