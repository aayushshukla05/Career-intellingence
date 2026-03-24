import { jwtVerify } from "jose";
export const runtime = "nodejs";

import { prisma } from "@/lib/prisma";
async function getUserIdFromRequest(req: Request) {
  const cookieHeader = req.headers.get("cookie");

  if (!cookieHeader) {
    throw new Error("No cookies found");
  }

  const token = cookieHeader
    .split("; ")
    .find((c) => c.startsWith("token="))
    ?.split("=")[1];

  if (!token) {
    throw new Error("Token not found");
  }

  const secret = new TextEncoder().encode(process.env.JWT_SECRET);

  const { payload } = await jwtVerify(token, secret);

  return payload.userId as string;
}

export async function GET(req: Request) {
  try {
    const userId = await getUserIdFromRequest(req);

    const { searchParams } = new URL(req.url);

    const status = searchParams.get("status");
    const search = searchParams.get("search");

    const apps = await prisma.application.findMany({
      where: {
        userId,

        status: status || undefined,

        OR: search
          ? [
              {
                company: {
                  contains: search,
                  mode: "insensitive",
                },
              },
              {
                role: {
                  contains: search,
                  mode: "insensitive",
                },
              },
            ]
          : undefined,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return Response.json(apps);
  } catch (err) {
    console.error(err);
    return Response.json({ error: "Error fetching data" }, { status: 500 });
  }
}
export async function POST(req: Request) {
  try {
    const userId = await getUserIdFromRequest(req);

    const body = await req.json();
    const { company, role,status } = body;

    const newApp = await prisma.application.create({
      data: {
        company,
        role,
        status,
        userId,
      },
    });

    return Response.json(newApp);
  } catch (error) {
  console.error(error);
  return new Response("Error creating application", { status: 500 });
}
}
export async function PATCH(req: Request) {
  try {
    const userId = await getUserIdFromRequest(req);

    const body = await req.json();
    const { id, status } = body;

    const updated = await prisma.application.updateMany({
      where: {
        id,
        userId,
      },
      data: {
        status,
      },
    });

    return Response.json(updated);
  } catch (err) {
    console.error(err);
    return new Response("Error updating", { status: 500 });
  }
}
export async function DELETE(req: Request) {
  try {
    const userId = await getUserIdFromRequest(req);

    const body = await req.json();
    const { id } = body;

    await prisma.application.deleteMany({
      where: {
        id,
        userId,
      },
    });

    return new Response("Deleted", { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response("Error deleting", { status: 500 });
  }
}