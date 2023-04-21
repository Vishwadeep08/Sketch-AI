import { useEffect, useState } from "react";

export default function PromptForm({
  initialPrompt,
  onSubmit,
  scribbleExists,
}) {
  const [prompt, setPrompt] = useState(initialPrompt);

  const disabled = !(scribbleExists && prompt?.length > 0);

  useEffect(() => {
    setPrompt(initialPrompt);
  }, [initialPrompt]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(e);
  };

  return (
    <form onSubmit={handleSubmit} className="animate-in fade-in duration-700">
      <div className="flex mt-8 ">
        <input
          id="prompt-input"
          type="text"
          name="prompt"
          style={{border:"none"}}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Tell us a bit about the image..."
          className="block w-full flex-grow rounded-l-md prompt shadow-md"
        />

        <button
          className={` gen-btn px-5 py-3 shadow-md flex-none ${
            disabled ? "opacity-20 cursor-not-allowed shadow-md	" : ""
          }`}
          type="submit"
          disabled={disabled}
        >
          Generate
        </button>
      </div>
    </form>
  );
}
