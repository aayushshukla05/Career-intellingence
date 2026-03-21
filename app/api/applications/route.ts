export const runtime = "nodejs";

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const apps = await prisma.application.findMany({
      orderBy: { createdAt: "desc" },
    });

    return Response.json(apps);
  } catch (err) {
    console.error(err);
    return new Response("Error fetching data", { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const app = await prisma.application.create({
      data: {
        company: body.company,
        role: body.role,
        status: body.status,
      },
    });

    return Response.json(app);
  } catch (err) {
    console.error(err);
    return new Response("Error creating data", { status: 500 });
  }
}
export async function PATCH(req: Request) {
  try {
    const body = await req.json();

    const updated = await prisma.application.update({
      where: { id: body.id },
      data: { status: body.status },
    });

    return Response.json(updated);
  } catch (err) {
    console.error(err);
    return new Response("Error updating", { status: 500 });
  }
}
export async function DELETE(req: Request) {
  try {
    const body = await req.json();

    await prisma.application.delete({
      where: { id: body.id },
    });

    return new Response("Deleted", { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response("Error deleting", { status: 500 });
  }
}