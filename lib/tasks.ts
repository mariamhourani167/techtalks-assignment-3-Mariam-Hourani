import { NextResponse } from "next/server";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

const tasks: Task[] = [
  {
    id: 1,
    title: "Review Route Handlers",
    completed: false,
  },
  {
    id: 2,
    title: "Practice Dynamic Routes",
    completed: true,
  },
];

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const task = tasks.find((task) => task.id === Number(id));

  if (!task) {
    return NextResponse.json(
      { error: "Task not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(task);
}