import feedbacks from "./feedbacks";

export async function GET(request) {
  return Response.json({
    status: 200,
    data: feedbacks,
  });
}

export async function POST(request) {
  const { message } = await request.json();
  const newMessage = { message, id: feedbacks.length + 1 };
  feedbacks.push(newMessage)
  return Response.json({
    status: 200,
    data: newMessage,   
  });
}
