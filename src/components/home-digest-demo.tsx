"use client";

import { useState } from "react";
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
  Download,
  Eye,
  FileCode2,
  Folder,
  GitBranch,
  MessageSquareText,
  Send,
  Workflow,
} from "lucide-react";

const files = {
  "README.md": `# Developers Lab\n\nUnderstand public GitHub repositories, ask questions grounded in repository files, review project activity, and export a structured Markdown digest.\n\n## Stack\nNext.js 15 · React 19 · TypeScript · Clerk · Prisma · GitHub API`,
  "src/app/page.tsx": `export default function Home() {\n  return (\n    <main className="min-h-screen">\n      <header>\n        <Navigation />\n      </header>\n      <RepositoryDigestDemo />\n    </main>\n  );\n}`,
  "src/lib/repository-digest.ts": `export const DEFAULT_DIGEST_LIMITS = {\n  maxFileSize: 50_000,\n  maxTotalSize: 500_000,\n} as const;\n\nexport function parseGitHubRepositoryUrl(url: string) {\n  // Validate and normalize a public GitHub repository URL.\n}\n\nexport function renderMarkdownContext(files, tree, warnings) {\n  // Format selected repository files as Markdown.\n}`,
  "src/app/(protected)/repo-str/page.tsx": `async function generateDigest(repositoryUrl: string) {\n  const response = await fetch("/api/repository-digest", {\n    method: "POST",\n    body: JSON.stringify({ repositoryUrl }),\n  });\n\n  if (!response.ok) {\n    throw new Error("Could not generate this digest.");\n  }\n\n  return response.json();\n}`,
};

const sampleDigest = `# Repository digest: OSS-Contribution-Lab\n\nA Next.js app for exploring public GitHub repositories.\n\n## Main areas\n- src/app: landing page, workspace and API routes\n- src/lib/repository-digest.ts: parsing and digest formatting\n- src/server: GitHub repository access and digest generation\n\n## Digest limits\n- Maximum file size: 50,000 characters\n- Maximum total size: 500,000 characters`;

export function HomeDigestDemo() {
  const [selectedFile, setSelectedFile] =
    useState<keyof typeof files>("src/app/page.tsx");
  const [showMarkdown, setShowMarkdown] = useState(false);
  const [srcOpen, setSrcOpen] = useState(true);
  const [appOpen, setAppOpen] = useState(true);
  const [readmeIncluded, setReadmeIncluded] = useState(true);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  function selectFile(path: keyof typeof files) {
    setSelectedFile(path);
    setShowMarkdown(false);
  }

  function downloadSample() {
    const content = readmeIncluded
      ? sampleDigest
      : sampleDigest.replace(
          "\n- src/app: landing page, workspace and API routes",
          "",
        );
    const url = URL.createObjectURL(
      new Blob([content], { type: "text/markdown" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "OSS-Contribution-Lab-digest.md";
    link.click();
    URL.revokeObjectURL(url);
  }

  function askSample() {
    if (!question.trim()) return;
    setAnswer(
      "The digest builder reads public GitHub files, applies include and size limits, then formats the selected content as Markdown. Start in src/server/repository-digest.ts; src/lib/repository-digest.ts defines shared limits and formatting helpers.",
    );
    setQuestion("");
  }

  return (
    <div className="relative mx-auto w-full max-w-2xl">
      <div className="absolute -inset-4 rounded-[2rem] bg-[#efefec] blur-xl" />
      <div className="relative overflow-hidden rounded-2xl border border-[#deded8] bg-white shadow-[0_24px_80px_-36px_rgba(0,0,0,0.24)]">
        <div className="flex items-center justify-between border-b border-[#eeeee9] px-5 py-4">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <div className="flex size-7 items-center justify-center rounded-lg bg-[#20221d] text-white">
              <BookOpen className="size-4" />
            </div>
            Repository digest
          </div>
          <span className="rounded-full bg-[#f1f1ee] px-2.5 py-1 text-[9px] font-semibold tracking-wide text-[#55574f]">
            LIVE DEMO
          </span>
        </div>
        <div className="border-b border-[#eee] bg-[#fafaf8] px-5 py-3">
          <div className="flex items-center gap-2 rounded-lg border border-[#e3e3de] bg-white px-3 py-2.5 text-xs text-[#4e4e4a]">
            <GitBranch className="size-3.5 shrink-0" />
            <span className="truncate">
              github.com / Suraj-Singhania / OSS-Contribution-Lab
            </span>
            <span className="ml-auto hidden shrink-0 text-[9px] text-[#85867f] sm:inline">
              main
            </span>
          </div>
        </div>
        <div className="grid min-h-[330px] grid-cols-[minmax(145px,0.72fr)_minmax(0,1.5fr)] sm:grid-cols-[minmax(175px,0.72fr)_minmax(0,1.5fr)]">
          <aside className="border-r border-[#eee] p-3 sm:p-4">
            <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold text-[#67695f]">
              <Workflow className="size-3.5" />
              Project files
            </div>
            <div className="space-y-0.5 text-[10px] sm:text-[11px]">
              <button
                onClick={() => setSrcOpen(!srcOpen)}
                className="flex w-full items-center gap-1 rounded px-1.5 py-1.5 text-left text-[#56584f] hover:bg-[#f6f6f3]"
                aria-expanded={srcOpen}
              >
                {srcOpen ? (
                  <ChevronDown className="size-3" />
                ) : (
                  <ChevronRight className="size-3" />
                )}
                <Folder className="size-3" />
                src
              </button>
              {srcOpen && (
                <>
                  <button
                    onClick={() => setAppOpen(!appOpen)}
                    className="flex w-full items-center gap-1 rounded py-1.5 pl-4 text-left text-[#686a62] hover:bg-[#f6f6f3]"
                    aria-expanded={appOpen}
                  >
                    {appOpen ? (
                      <ChevronDown className="size-3" />
                    ) : (
                      <ChevronRight className="size-3" />
                    )}
                    <Folder className="size-3" />
                    app
                  </button>
                  {appOpen && (
                    <button
                      onClick={() => selectFile("src/app/page.tsx")}
                      className={`flex w-full items-center gap-1 rounded py-1.5 pl-8 text-left ${selectedFile === "src/app/page.tsx" ? "bg-[#f2f2ef] font-medium text-[#363630]" : "text-[#686a62] hover:bg-[#f8f8f6]"}`}
                    >
                      <FileCode2 className="size-3 shrink-0" />
                      page.tsx
                    </button>
                  )}
                  <button
                    onClick={() =>
                      selectFile("src/app/(protected)/repo-str/page.tsx")
                    }
                    className={`flex w-full items-start gap-1 rounded py-1.5 pl-4 text-left ${selectedFile === "src/app/(protected)/repo-str/page.tsx" ? "bg-[#f2f2ef] font-medium text-[#363630]" : "text-[#686a62] hover:bg-[#f8f8f6]"}`}
                  >
                    <FileCode2 className="mt-0.5 size-3 shrink-0" />
                    <span className="break-all">repo-str/page.tsx</span>
                  </button>
                  <button
                    onClick={() => selectFile("src/lib/repository-digest.ts")}
                    className={`flex w-full items-start gap-1 rounded py-1.5 pl-4 text-left ${selectedFile === "src/lib/repository-digest.ts" ? "bg-[#f2f2ef] font-medium text-[#363630]" : "text-[#686a62] hover:bg-[#f8f8f6]"}`}
                  >
                    <FileCode2 className="mt-0.5 size-3 shrink-0" />
                    <span className="break-all">lib/repository-digest.ts</span>
                  </button>
                </>
              )}
              <button
                onClick={() => selectFile("README.md")}
                className={`flex w-full items-center gap-1 rounded px-1.5 py-1.5 text-left ${selectedFile === "README.md" ? "bg-[#f2f2ef] font-medium text-[#363630]" : "text-[#686a62] hover:bg-[#f8f8f6]"}`}
              >
                <FileCode2 className="size-3 shrink-0" />
                README.md
              </button>
            </div>
          </aside>
          <div className="min-w-0 p-3 sm:p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-1.5 truncate text-[10px] font-semibold text-[#67695f]">
                <Code2 className="size-3.5 shrink-0" />
                <span className="truncate">
                  {showMarkdown ? "Repository digest" : selectedFile}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setShowMarkdown(false)}
                  className={`rounded px-2 py-1 text-[9px] ${!showMarkdown ? "bg-[#efefec] font-semibold text-[#34352f]" : "text-[#777970] hover:bg-[#f6f6f3]"}`}
                >
                  File
                </button>
                <button
                  type="button"
                  onClick={() => setShowMarkdown(true)}
                  className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[9px] ${showMarkdown ? "bg-[#efefec] font-semibold text-[#34352f]" : "text-[#777970] hover:bg-[#f6f6f3]"}`}
                >
                  <Eye className="size-3" />
                  Digest
                </button>
              </div>
            </div>
            <pre className="h-[180px] overflow-auto rounded-lg bg-[#1c1d1a] p-3 font-mono text-[9px] leading-[1.75] whitespace-pre-wrap text-[#e3e3df] sm:h-[195px] sm:text-[10px]">
              {showMarkdown
                ? readmeIncluded
                  ? sampleDigest
                  : sampleDigest.replace(
                      "\n- src/app: landing page, workspace and API routes",
                      "",
                    )
                : files[selectedFile]}
            </pre>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[9px] text-[#8b8d83]">
              <label className="inline-flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={readmeIncluded}
                  onChange={(event) => setReadmeIncluded(event.target.checked)}
                  className="size-3 accent-[#20221d]"
                />
                <span>Include README in digest</span>
              </label>
              <button
                type="button"
                onClick={downloadSample}
                className="inline-flex items-center gap-1 rounded-md border border-[#e8e8e4] px-2 py-1 font-medium text-[#55574f] hover:bg-[#f6f6f3]"
              >
                <Download className="size-3" />
                Download .md
              </button>
            </div>
            <div className="mt-3 rounded-lg border border-[#e8e8e4] bg-[#fafaf8] p-2.5">
              <div className="mb-1.5 flex items-center gap-1.5 text-[9px] font-semibold text-[#55574f]">
                <MessageSquareText className="size-3" />
                Ask about this repo
              </div>
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  askSample();
                }}
                className="flex gap-1.5"
              >
                <input
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  placeholder="How is the digest generated?"
                  className="min-w-0 flex-1 rounded-md border border-[#e3e3de] bg-white px-2 py-1.5 text-[10px] outline-none focus:border-[#999a92]"
                  aria-label="Ask a question about the example repository"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 rounded-md bg-[#20221d] px-2 py-1.5 text-[9px] font-medium text-white hover:bg-[#383a34]"
                  aria-label="Ask question"
                >
                  <Send className="size-3" />
                  <span className="hidden sm:inline">Ask</span>
                </button>
              </form>
              {answer && (
                <div className="mt-2 flex gap-1.5 text-[9px] leading-4 text-[#55574f]">
                  <Check className="mt-0.5 size-3 shrink-0" />
                  <p>{answer}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
