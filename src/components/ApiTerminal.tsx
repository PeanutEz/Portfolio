"use client";

import { useEffect, useRef, useState } from "react";
import { PlayIcon } from "@phosphor-icons/react/dist/csr/Play";
import { SpinnerGapIcon } from "@phosphor-icons/react/dist/csr/SpinnerGap";

type ApiResponse = {
  name: string;
  role: string;
  focus: string[];
  loves: string;
};

const fallback: ApiResponse = {
  name: "Luke (嘉乐)",
  role: "Backend Developer",
  focus: ["thoughtful APIs", "efficient databases", "reliable systems"],
  loves: "the details that matter",
};

export default function ApiTerminal() {
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const controller = useRef<AbortController | null>(null);
  useEffect(() => () => controller.current?.abort(), []);

  async function sendRequest() {
    if (state === "loading") return;
    setState("loading");
    const request = new AbortController();
    controller.current = request;
    try {
      const result = await fetch("/api/hello", {
        signal: request.signal,
        cache: "no-store",
      });
      if (!result.ok) throw new Error("Request failed");
      setResponse(await result.json());
      setState("success");
    } catch {
      if (!request.signal.aborted) setState("error");
    }
  }

  const data = response ?? fallback;

  return (
    <figure className="hero-visual">
      <div className="inkstone">
        <div className="inkstone-header">
          <span className="inkstone-title">hello.http</span>
          <span className="inkstone-hint">a real endpoint, try it</span>
        </div>
        <div className="inkstone-body">
          <p className="inkstone-request">
            <span className="method">GET</span> /api/hello
          </p>
          <pre className="inkstone-code" aria-label="Example JSON response">
            <span className="code-punctuation">{"{"}</span>
            {"\n  "}
            <span className="code-key">&quot;name&quot;</span>:{" "}
            <span className="code-string">&quot;{data.name}&quot;</span>,
            {"\n  "}
            <span className="code-key">&quot;role&quot;</span>:{" "}
            <span className="code-string">&quot;{data.role}&quot;</span>,
            {"\n  "}
            <span className="code-key">&quot;focus&quot;</span>: [
            {data.focus.map((item, index) => (
              <span key={item}>
                {"\n    "}
                <span className="code-string">&quot;{item}&quot;</span>
                {index < data.focus.length - 1 ? "," : ""}
              </span>
            ))}
            {"\n  "}],{"\n  "}
            <span className="code-key">&quot;loves&quot;</span>:{" "}
            <span className="code-string">&quot;{data.loves}&quot;</span>
            {"\n"}
            <span className="code-punctuation">{"}"}</span>
          </pre>
        </div>
        <div className="inkstone-footer">
          <span className={`request-status ${state}`} role="status">
            {state === "idle"
              ? "Ready when you are."
              : state === "loading"
                ? "Sending…"
                : state === "success"
                  ? "200 OK, that came from the server just now."
                  : "Couldn’t connect. Try again?"}
          </span>
          <button
            className="request-button"
            disabled={state === "loading"}
            onClick={sendRequest}
          >
            {state === "loading" ? (
              <SpinnerGapIcon className="spin" size={13} />
            ) : (
              <PlayIcon size={12} weight="fill" />
            )}
            {state === "success" ? "Run again" : "Send request"}
          </button>
        </div>
      </div>
      <figcaption className="visual-caption">
        Request in, response out. Most of my days live somewhere in between.
      </figcaption>
    </figure>
  );
}
