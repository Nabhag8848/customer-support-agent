import dotenv from "dotenv";
import { v4 as uuidv4 } from "uuid";
import { HumanMessage } from "langchain";
import { buildAgent } from "./agent.js";

dotenv.config();

async function main() {
  const agent = buildAgent();
  const threadId = uuidv4();
  const config = { configurable: { thread_id: threadId } };

  console.log("=== Turn 1: Warranty Collection ===");
  let result = await agent.invoke(
    { messages: [new HumanMessage("Hi, my phone screen is cracked")] },
    config,
  );
  for (const msg of result.messages) {
    console.log(msg.content);
  }

  console.log("\n=== Turn 2: Warranty Response ===");
  result = await agent.invoke(
    { messages: [new HumanMessage("Yes, it's still under warranty")] },
    config,
  );
  for (const msg of result.messages) {
    console.log(msg.content);
  }
  console.log(`Current step: ${result.currentStep}`);

  console.log("\n=== Turn 3: Issue Description ===");
  result = await agent.invoke(
    {
      messages: [
        new HumanMessage("The screen is physically cracked from dropping it"),
      ],
    },
    config,
  );
  for (const msg of result.messages) {
    console.log(msg.content);
  }
  console.log(`Current step: ${result.currentStep}`);

  console.log("\n=== Turn 4: Resolution ===");
  result = await agent.invoke(
    { messages: [new HumanMessage("What should I do?")] },
    config,
  );
  for (const msg of result.messages) {
    console.log(msg.content);
  }

  console.log("\n=== Turn 5: Go Back — Correct Warranty ===");
  result = await agent.invoke(
    {
      messages: [
        new HumanMessage(
          "Actually, I made a mistake - my device is out of warranty",
        ),
      ],
    },
    config,
  );
  for (const msg of result.messages) {
    console.log(msg.content);
  }
  console.log(`Current step: ${result.currentStep}`);
}

main().catch(console.error);
