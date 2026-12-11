import { GoogleGenerativeAI } from "@google/generative-ai";

export const aiSummariseCommit = async (diff: string): Promise<string> => {
  const prompt = `You are an expert programmer, and you are trying to summarize a git diff.

Reminders about the git diff format:

For every file, there are a few metadata lines, like:
diff --git a/lib/index.js b/lib/index.js
index aadf691..bfef603 100644
--- a/lib/index.js
+++ b/lib/index.js

This means that lib/index.js was modified in this commit.
A line starting with + means it was added.
A line starting with - means it was deleted.
Lines without either prefix are context lines and are included only to help understand the changes.

Guidelines:
- Summarize the actual changes introduced by the diff.
- Use concise, action-oriented comments.
- Include file paths in square brackets when relevant.
- Use one comment per distinct change.
- Do not describe unchanged context lines or invent changes.
- Return only the summary comments, without introductory text or markdown code fences.

Please summarize the following git diff:\n${diff}`;

  const geminiApiKey = process.env.GEMINI_API_KEY?.trim();
  if (!geminiApiKey) {
    throw new Error("Configure GEMINI_API_KEY to summarize commits.");
  }
  const model = new GoogleGenerativeAI(geminiApiKey).getGenerativeModel({
    model: "gemini-3.5-flash-lite",
  });
  const response = await model.generateContent(prompt);

  return response.response.text();
};
