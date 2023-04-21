import React, { useEffect, useRef, useState } from "react";
import { ReactSketchCanvas } from "react-sketch-canvas";
import { Undo2 as UndoIcon, Redo2 as RedoIcon, Trash as TrashIcon } from "lucide-react";

export default function Canvas({
  onScribble,
  scribbleExists,
  setScribbleExists,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    document
      .querySelector("#react-sketch-canvas__stroke-group-0")
      ?.removeAttribute("mask");
  }, []);

  const onChange = async () => {
    const paths = await canvasRef.current.exportPaths();
    localStorage.setItem("paths", JSON.stringify(paths, null, 2));

    if (!paths.length) return;

    setScribbleExists(true);

    const data = await canvasRef.current.exportImage("png");
    onScribble(data);
  };

  const undo = () => {
    canvasRef.current.undo();
  };

  const redo = () => {
    canvasRef.current.redo();
  };

  const reset = () => {
    setScribbleExists(false);
    canvasRef.current.resetCanvas();
  };

  const [color, setcolor] = useState("Black");
  return (
    <div className="relative">
      {scribbleExists || (
        <div>
          <div className="absolute grid w-full h-full p-3 place-items-center pointer-events-none text-xl">
            <span className="opacity-40">Unleash your creativity here..</span>
          </div>
        </div>
      )}

      <ReactSketchCanvas
        ref={canvasRef}
        className="w-full aspect-square border-0 shadow-md cursor-pointer mt-8"
        strokeWidth={3}
        strokeColor={color}
        style={{ border: "none !important"}}
        onChange={onChange}
        withTimestamp={true}
      />
      <div className="color-palette shadow-md">
        <p id="red"
          onClick={() => {
            setcolor("Red");
            document.getElementById("red").style.transform = "scale(1.2)"
            document.getElementById("red").style.transition = "all .15s ease"
            document.getElementById("blue").style.transform = "none"
            document.getElementById("green").style.transform = "none"
            document.getElementById("black").style.transform = "none"
          }}
        >
        </p>
        <p id="blue"
          onClick={() => {
            setcolor("Blue");
            document.getElementById("blue").style.transform = "scale(1.2)"
            document.getElementById("blue").style.transition = "all .15s ease"
            document.getElementById("red").style.transform = "none"
            document.getElementById("green").style.transform = "none"
            document.getElementById("black").style.transform = "none"
          }}
        >
        </p>
        <p id="black"
          onClick={() => {
            setcolor("Black");
            document.getElementById("black").style.transform = "scale(1.2)"
            document.getElementById("black").style.transition = "all .15s ease"
            document.getElementById("red").style.transform = "none"
            document.getElementById("green").style.transform = "none"
            document.getElementById("blue").style.transform = "none"
          }}
        >
        </p>
        <p id="green"
          onClick={() => {
            setcolor("Green");
            document.getElementById("green").style.transform = "scale(1.2)"
            document.getElementById("green").style.transition = "all .15s ease"
            document.getElementById("red").style.transform = "none"
            document.getElementById("blue").style.transform = "none"
            document.getElementById("black").style.transform = "none"
          }}
        >
        </p>
      </div>

      {scribbleExists && (
        <div className="animate-in fade-in duration-700 text-left mt-3">
          <button className="lil-button" onClick={undo}>
            <UndoIcon className="icon" />
            Undo
          </button>
          <button className="lil-button" onClick={redo}>
            <RedoIcon className="icon" />
            Redo
          </button>
          <button className="lil-button" onClick={reset}>
            <TrashIcon className="icon" />
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
