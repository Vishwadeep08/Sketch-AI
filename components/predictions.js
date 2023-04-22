import { Fragment, useEffect, useRef, useState } from "react";
import Loader from "components/loader";
import { getFirestore, collection, addDoc } from "firebase/firestore";
import app from "../components/Firebase";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { toast } from "react-toastify";

const auth = getAuth(app);

const db = getFirestore(app);

export default function Predictions({ predictions, submissionCount }) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (submissionCount > 0) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [predictions, submissionCount]);

  if (submissionCount === 0) return;

  return (
    <section className="w-full my-20">
      <h2 className="text-center text-3xl font-bold m-6 result">Output</h2>

      {submissionCount > Object.keys(predictions).length && (
        <div className="pb-10 mx-auto w-full text-center">
          <div className="pt-10" ref={scrollRef} />
          <Loader />
        </div>
      )}

      {Object.values(predictions)
        .slice()
        .reverse()
        .map((prediction, index) => (
          <Fragment key={prediction.id}>
            {index === 0 &&
              submissionCount == Object.keys(predictions).length && (
                <div ref={scrollRef} />
              )}
            <Prediction prediction={prediction} />
          </Fragment>
        ))}
    </section>
  );
}

export function Prediction({ prediction = false }) {
  const [user, setUser] = useState([]);
  const notify = () =>
    toast.success("Image saved successfully!", {
      position: "bottom-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
      } else {
      }
    });
  }, []);

  const handleDownload = async () => {
    notify();
    // Get the URL of the original image
    const imageUrl = prediction.output[prediction.output.length - 1];
    // Get the existing array of output image URLs from local storage, or create a new array if it doesn't exist
    try {
      await addDoc(collection(db, "Users"), {
        name: user.displayName,
        mail: user.email,
        prompt:prediction.input.prompt,
        GeneratedImage: imageUrl,
      });
    } catch (e) {
      console.error(e);
    }

    try {
      // Fetch the image as a blob
      const response = await fetch(imageUrl);
      const blob = await response.blob();

      // Create a download link
      const downloadLink = document.createElement("a");
      downloadLink.href = URL.createObjectURL(blob);
      downloadLink.download = "sketch_ai.jpg"; // Set the desired file name
      document.body.appendChild(downloadLink);
      downloadLink.click(); // Trigger the download
      document.body.removeChild(downloadLink); // Remove the anchor element

      // Clean up the URL.createObjectURL
      URL.revokeObjectURL(downloadLink.href);
    } catch (error) {
      console.error("Error downloading image:", error);
    }
  };

  if (!prediction) return null;

  return (
    <div className="mt-9 mb-12 animate__animated animate__fadeInLeft">
      <div className="shadow-lg border-0 my-5 p-2 bg-white flex rounded-xl">
        <div className="w-1/2 aspect-square relative art-img ">
          <p className="label1">Sketch</p>
          <img
            src={prediction.input.image}
            alt="input scribble"
            className="w-full aspect-square rounded-xl "
          />
        </div>
        <div className="w-1/2 aspect-square relative art-img">
          {prediction.output?.length ? (
            <>
              <p className="label">AI Generated</p>
              <img
                src={prediction.output[prediction.output.length - 1]}
                alt="output image"
                className="w-full aspect-square rounded-xl "
              />
            </>
          ) : (
            <div className="grid h-full place-items-center">
              <Loader />
            </div>
          )}
        </div>
      </div>
      {/* <div className="text-center px-4 opacity-60 text-xl">
        &ldquo;{prediction.input.prompt}&rdquo;
      </div> */}
      <div className="text-center py-2 my-8">
        <button className="download-btn shadow-xl" onClick={handleDownload}>
          Download & Save
        </button>
      </div>
    </div>
  );
}
