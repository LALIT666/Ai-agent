import { OpenRouter } from "@openrouter/sdk";

const apiKey = process.env.OPENROUTER_API_KEY;

const client = new OpenRouter({ apiKey });
console.log("Client connected");

type Message = {
  role: "user" | "assistant";
  content: string;
};

const messages: Message[] = [];

function addNumbers(a: number, b: number) {
  return a + b;
}

const tools = [
  {
    type: "function" as const,
    function: {
      name: "addNumbers",
      description: "Add Two numbers",
      parameters: {
        type: "object",
        properties: {
          a: { type: "number" },
          b: { type: "number" },
        },
        required: ["a", "b"],
      },
    },
  },
];

const response = await client.chat.send({
  chatRequest: {
    model: "openrouter/free",
    messages: [
      {
        role: "user",
        content: "Use addNumbers to add 15 and 25",
      },
    ],
    tools,
    toolChoice: "required",
    stream: false,
  },
});

if ("choices" in response) {
  const toolCall = response.choices[0]?.message.toolCalls?.[0];

  if (toolCall?.function.name === "addNumbers") {
    const args = JSON.parse(toolCall.function.arguments);

    const result = addNumbers(args.a, args.b);

    console.log("Result:", result);
  }
}
