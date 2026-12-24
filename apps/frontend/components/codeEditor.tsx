"use client"

import Editor, { OnChange } from "@monaco-editor/react";

const CodeEditor = () => {
  return (
    <div className="h-screen w-full overflow-hidden bg-zinc-950 shadow-sm">
      <Editor
        height="100%"
        language="typescript"
        theme="vs-dark"
        options={{
          readOnly: false
        }}/>
    </div>
  )
}

export default CodeEditor
