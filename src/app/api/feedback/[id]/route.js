import feedbacks from "../feedbacks";

export async function GET(request, { params }) {
  const { id } = await params;
  const singleFeedback = feedbacks.find((item) => item.id === Number(id));

  if (!singleFeedback) {
    return Response.json(
      {
        status: 404,
        message: "Feedback not found",
      },
      { status: 404 }
    );
  }

  return Response.json({
    status: 200,
    data: singleFeedback,
  });
}
