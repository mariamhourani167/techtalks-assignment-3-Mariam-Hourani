import { NextResponse } from "next/server";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

type RouteContext = {
  params: Promise<{ id: string }>;
};

type TasksModule = {
  tasks?: Task[];
};

const tasksModule = require("../../../lib/tasks") as TasksModule;
const typedTasks: Task[] = Array.isArray(tasksModule.tasks)
  ? tasksModule.tasks
  : [];

export async function GET(
  request: Request,
  context: RouteContext
) {
  const { id } = await context.params;
  const taskId = Number(id);

  if (!Number.isInteger(taskId)) {
    return NextResponse.json(
      { error: "Invalid task ID" },
      { status: 400 }
    );
  }

  const task = typedTasks.find((task) => task.id === taskId);

  if (!task) {
    return NextResponse.json(
      { error: "Task not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(
    { data: task },
    { status: 200 }
  );
}

export async function PATCH(
  request: Request,
  context: RouteContext
) {
  const { id } = await context.params;
  const taskId = Number(id);

  if (!Number.isInteger(taskId)) {
    return NextResponse.json(
      { error: "Invalid task ID" },
      { status: 400 }
    );
  }

  const task = typedTasks.find((task) => task.id === taskId);

  if (!task) {
    return NextResponse.json(
      { error: "Task not found" },
      { status: 404 }
    );
  }

  try {
    const body = await request.json();

    if (
      !body ||
      typeof body !== "object" ||
      Object.keys(body).length === 0
    ) {
      return NextResponse.json(
        { error: "Update body cannot be empty" },
        { status: 400 }
      );
    }

    if (
      body.title !== undefined &&
      (typeof body.title !== "string" ||
        body.title.trim() === "")
    ) {
      return NextResponse.json(
        { error: "Title cannot be empty" },
        { status: 400 }
      );
    }

    if (
      body.completed !== undefined &&
      typeof body.completed !== "boolean"
    ) {
      return NextResponse.json(
        { error: "Completed must be a boolean" },
        { status: 400 }
      );
    }

    if (body.title !== undefined) {
      task.title = body.title.trim();
    }

    if (body.completed !== undefined) {
      task.completed = body.completed;
    }

    return NextResponse.json(
      { data: task },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}

export async function DELETE(
  request: Request,
  context: RouteContext
) {
  const { id } = await context.params;
  const taskId = Number(id);

  if (!Number.isInteger(taskId)) {
    return NextResponse.json(
      { error: "Invalid task ID" },
      { status: 400 }
    );
  }

  const taskIndex = typedTasks.findIndex(
    (task) => task.id === taskId
  );

  if (taskIndex === -1) {
    return NextResponse.json(
      { error: "Task not found" },
      { status: 404 }
    );
  }

  typedTasks.splice(taskIndex, 1);

  return NextResponse.json(
    {
      data: {
        message: "Task deleted successfully",
      },
    },
    { status: 200 }
  );
}