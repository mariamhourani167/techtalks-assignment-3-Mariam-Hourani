import { NextResponse } from "next/server";
import { tasks, type Task } from "@/lib/tasks";

export async function GET() {
  return NextResponse.json({ data: tasks }, { status: 200 });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (
      !body ||
      typeof body.title !== "string" ||
      body.title.trim() === ""
    ) {
      return NextResponse.json(
        { error: "Title is required" },
        { status: 400 }
      );
    }

    const newTask: Task = {
      id: tasks.length > 0
        ? Math.max(...tasks.map((task: Task) => task.id)) + 1
        : 1,
      title: body.title.trim(),
      completed: false,
    };

    tasks.push(newTask);

    return NextResponse.json(
      { data: newTask },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}