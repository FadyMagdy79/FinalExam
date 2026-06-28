import { NextResponse } from "next/server";

interface User {
  name: string;
  email: string;
}

const users: User[] = [
  {
    name: "Ali",
    email: "ali@gmail.com",
  },
  {
    name: "Shimaa",
    email: "shimaa@gmail.com",
  },
];

export function GET() {
  return NextResponse.json({
    users: users,
  });
}

export async function POST(request: Request) {
  const user: User = await request.json();

  users.push(user);

  return NextResponse.json({
    message: "User added successfully",
    users: users,
  });
} 