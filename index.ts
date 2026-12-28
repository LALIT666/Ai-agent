import axios from "axios";

const apiKey = process.env.OPENROUTER_API_KEY;

try {
  const response = await axios.post(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      model: "openrouter/free",
      messages: [
        {
          role: "user",
          content: "What is 4 + 5?",
        },
      ],
    },
    {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
    },
  );

  console.log("AI response: ", response.data.choices[0].message.content);
} catch (error) {
  if (axios.isAxiosError(error)) {
    console.log("Error: ", error.response?.data ?? error.message);
  } else {
    console.log("Error: ", error);
  }
}
