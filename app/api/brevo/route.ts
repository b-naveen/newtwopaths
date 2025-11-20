import * as brevo from "@getbrevo/brevo";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email, firstName, lastName } = await req.json();

    // Instantiate and configure the Brevo API client (server-side only)
    const contactsApi = new brevo.ContactsApi();
    contactsApi.setApiKey(
      brevo.ContactsApiApiKeys.apiKey,
      process.env.BREVO_API_KEY as string
    );

    console.log(process.env.BREVO_API_KEY)

    const contact = new brevo.CreateContact();
    contact.email = email;
    contact.attributes = {
      FIRSTNAME: firstName,
      LASTNAME: lastName,
    };
    contact.listIds = [Number(process.env.BREVO_CONTACT_LIST_ID)];
    // ... optional listIds ...

    await contactsApi.createContact(contact);

    return NextResponse.json({ message: "Contact added successfully" }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Failed to add contact" },
      { status: 500 }
    );
  }
}