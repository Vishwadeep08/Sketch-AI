import "../styles/globals.css";
import "../styles/prompt.css";
import "../styles/bg.css";
import "../styles/landingPage.css";
import "animate.css";
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <ToastContainer />
    </>
  );
}

export default MyApp;
