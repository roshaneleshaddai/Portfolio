import { NextResponse } from "next/server";
import dbConnect from "../../../lib/mongodb";
import Contact from "../../../models/Contact";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, phone, message } = body || {};
    if (!name || !email || !phone) {
      return NextResponse.json({ error: "Name, email and phone are required." }, { status: 400 });
    }
    await dbConnect();
    const doc = await Contact.create({ name, email, phone, message });
    return NextResponse.json({ ok: true, id: String(doc._id) }, { status: 201 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
