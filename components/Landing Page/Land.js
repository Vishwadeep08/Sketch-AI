import { React, useState, useEffect } from "react";
import { Link } from "react-scroll";
import { ArrowUp as UpArrow } from "lucide-react";
import app from "../Firebase";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { getAuth } from "firebase/auth";

const auth = getAuth(app);

const provider = new GoogleAuthProvider();

function Land() {
  const [showUpArrow, setShowUpArrow] = useState(false);
  const [showTeam, setshowTeam] = useState(false);

  const GoogleAuth = async () => {
    signInWithPopup(auth, provider)
      .then((result) => {
        console.log(result);
      })
      .catch((error) => {});
  };

  const handleScroll = () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > 220) {
      setShowUpArrow(true);
    } else {
      setShowUpArrow(false);
    }
  };

  const handleScroll2 = () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > 120) {
      setshowTeam(true);
    } else {
      setshowTeam(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("scroll", handleScroll2);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scroll", handleScroll2);
    };
  }, []);

  const handleUpArrowClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div className="background">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
      {showUpArrow && (
        <div
          className={`up-arrow animate__animated ${
            showUpArrow ? "animate__fadeIn" : "animate__fadeOut"
          }`}
          onClick={handleUpArrowClick}
        >
          <UpArrow />
        </div>
      )}

      <div className="navbar">
        <h1>Sketch.AI</h1>
        <div className="nav-left">
          <p>
            <Link
              to="navbar"
              smooth={true}
              duration={800}
              offset={-50} // Adjust the offset based on your layout
            >
              Home
            </Link>
          </p>
          <p>
            <Link
              to="services-data"
              smooth={true}
              duration={800}
              offset={-50} // Adjust the offset based on your layout
            >
              Services
            </Link>
          </p>
          <p>
            <Link
              to="team"
              smooth={true}
              duration={800}
              offset={-50} // Adjust the offset based on your layout
            >
              Team Members
            </Link>
          </p>
        </div>
      </div>
      <div className="main-body">
        <div className="content-body">
          <div className="left-body animate__animated animate__fadeInLeft">
            <p className="first-data">Unleash your creativity with Sketch.AI</p>
            <p className="second-data mt-5">
              Empower Your Imagination with Sketch AI: Create One-of-a-Kind
              Artworks as Your Sketches Come to Life through AI-Generated
              Masterpieces!
            </p>
            <button className="try-btn mt-8 shadow-xl" onClick={GoogleAuth}>
              Try It for free
            </button>
          </div>
          <div className="right-body animate__animated animate__fadeInRight">
            <img className="right-img" src="/sample.png" alt="" />
          </div>
        </div>
      </div>
      <div className="services-data">
        <div className="services-section">
          <div className="first-one shadow-lg animate__animated animate__fadeInLeft">
            <img
              className="service-img"
              src="/Artistic Inspiration.png"
              alt=""
            />
            <p className="title-one">Artistic Inspiration</p>
            <p className="desc-one">
              Sketch AI can serve as a valuable tool for artists and designers
              who seek creative inspiration. Users can sketch their ideas or
              concepts, and the AI-generated artworks can provide new
              perspectives, styles, and possibilities for further exploration.
            </p>
          </div>
          <div className="second-one shadow-lg animate__animated animate__zoomIn">
            <img
              className="service-img"
              src="/Marketing and Branding.png"
              alt=""
            />
            <p className="title-two">Marketing and Branding</p>
            <p className="desc-two">
              Sketch AI can be utilized in marketing and branding efforts to
              create eye-catching and original visual elements. Users can
              generate AI-generated artworks from their brand logos, symbols, or
              ideas, which can be used for promotional materials, social media
              posts, and other marketing collateral.
            </p>
          </div>
          <div className="third-one shadow-lg animate__animated animate__fadeInRight">
            <img
              className="service-img"
              src="/Concept Visualization.png"
              alt=""
            />
            <p className="title-three">Concept Visualization</p>
            <p className="desc-three">
              Sketch AI can be used to quickly visualize and explore design
              concepts, architectural ideas, or product prototypes. Users can
              sketch their concepts, and the AI-generated artworks can provide
              visual representations that can help in refining and communicating
              their ideas to stakeholders or clients.
            </p>
          </div>
        </div>
      </div>
      <div
        className="team"
        
      >
        <p>Team Members</p>
        <div className="team-members" style={showTeam ? { display: "flex" } : { display: "none" }}>
          <div className="member-one member shadow-lg animate__animated animate__fadeInUp">
            <img src="/me.png" alt="Shubhojeet Bera" className="mem1-img" />

            <p className="mem-name">Shubhojeet Bera</p>
            <p className="mem-role">
              Well, I handled all the UI implementation part and building logics
              to the app.
            </p>
          </div>
          <div className="member-two member shadow-lg animate__animated animate__fadeInUp">
            <img
              src="/vivekanand.png"
              alt="Shubhojeet Bera"
              className="mem2-img"
            />
            <p className="mem-name">Vivekanand Namdeo</p>
            <p className="mem-role">
              Hey! I contributed in API integration as well as implementing AI
              model.
            </p>
          </div>
          <div className="member-three member shadow-lg animate__animated animate__fadeInUp">
            <img src="/shweta.png" alt="Shubhojeet Bera" className="mem3-img" />
            <p className="mem-name">Shweta Yadav</p>
            <p className="mem-role">
              I designed all the components of the app to enhance the User
              Experience.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Land;
