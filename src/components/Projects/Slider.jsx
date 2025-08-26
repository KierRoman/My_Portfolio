import React, { useEffect, useRef } from "react";
import "./Slider.css";

const Slider = () => {
  const boxRef = useRef(null);
  const currentIndexRef = useRef(3);
  const lastScrollTimeRef = useRef(0);
  const scrollDebounce = 300;
  const updateCarousel = (index) => {
    const cards = boxRef.current.querySelectorAll(".card");
    cards.forEach((card, i) => {
      const offset = i - index;
      const clamped = Math.max(-3, Math.min(3, offset));
      const translateX = clamped * 300;
      const scale = 1 - Math.abs(clamped) * 0.1;
      const rotateY = clamped * -15;

      card.style.transform = `
            translate3d(${translateX}px, 0, 0)
            scale(${scale})
            rotateY(${rotateY}deg)
        `;

      card.style.zIndex = 100 - Math.abs(clamped);
      card.style.opacity = Math.abs(clamped) > 3 ? 0 : 1;
    });
  };

  useEffect(() => {
    const handleWheel = (e) => {
      const now = Date.now();
      if (now - lastScrollTimeRef.current < scrollDebounce) return;

      const direction = Math.sign(-e.deltaX); // 1 or -1
      // Only update if there's a direction
      if (direction !== 0) {
        const cards = boxRef.current.querySelectorAll(".card");
        currentIndexRef.current =
          (currentIndexRef.current + direction + cards.length) % cards.length;
        updateCarousel(currentIndexRef.current);
        lastScrollTimeRef.current = now;
      }
    };
    updateCarousel(currentIndexRef.current);

    window.addEventListener("wheel", handleWheel, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, []);

  return (
    <div className="sec2">
        <h1>Projects</h1>
      <div className="box" ref={boxRef}>
        <div className="card">
          <div className="item">
            <img src="images/AOT.jpg" alt="Attack Titan AOT"></img>
            <a
              href="https://kierroman.github.io/AOT-Whack-a-Mole/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Website &rarr;
            </a>
            <div className="projectText">
              <h4>Whack A Titan</h4>
              <p>Whack a Mole webgame with Attack on Titan theme!</p>
              <div className="technologies">
                <img id="tech" src="images/Javascript.png" alt="" />
                <img id="tech" src="images/HTML.png" alt="" />
                <img id="tech" src="images/CSS.png" alt="" />
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="item">
            
          <img src="images/MomMe.png" alt="MomMe App Screenshot"></img>
          <a
            href="https://momme-3b787f93f096.herokuapp.com/"
            target="_blank"
            rel="noopener noreferrer"
            >
            Visit Website &rarr;
          </a>
          <div className="projectText">
            <h4>MomMe</h4>
            <p>App that helps moms track all things baby!</p>
            <div className="technologies">
              <img id="tech" src="images/Python.png" alt="" />
              <img id="tech" src="images/PostgreSQL.png" alt="" />
              <img id="tech" src="images/CSS.png" alt="" />
              <img id="tech" src="images/Django.png" alt="" />
            </div>
          </div>
              </div>
        </div>

        <div className="card">
            <div className="item">
          <img src="images/ReelzAir.png" alt="ReelzAir App"></img>
          <a
            href="https://reelz-air-03741770c378.herokuapp.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit Website &rarr;
          </a>
          <div className="projectText">
            <h4>ReelzAir</h4>
            <p>
              Prototype developed with UI/UX designers to build a commerce site
              for air cleaning units
            </p>
            <div className="technologies">
              <img id="tech" src="images/Python.png" alt="" />
              <img id="tech" src="images/PostgreSQL.png" alt="" />
              <img id="tech" src="images/CSS.png" alt="" />
              <img id="tech" src="images/Django.png" alt="" />
            </div>
          </div>
          </div>
        </div>

        <div className="card">
            <div className="item">
          <img
            src="images/OkayestFitness.png"
            alt="Okayest Fitness App Screenshot"
          ></img>
          <a
            href="https://okayestfitness-2957c3ac2916.herokuapp.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit Website &rarr;
          </a>
          <div className="projectText">
            <h4>Okayest Fitness</h4>
            <p>App that helps you track your fitness goals!</p>
            <div className="technologies">
              <img id="tech" src="images/MongoDB.png" alt="" />
              <img id="tech" src="images/Express.png" alt="" />
              <img id="tech" src="images/NodeJS.png" alt="" />
            </div>
          </div>
          </div>
        </div>

        <div className="card">
            <div className="item">
          <img src="images/WekidaApp.png" alt="Wekida App Screenshot"></img>
          <a
            href="https://wekida.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit Website &rarr;
          </a>
          <div className="projectText">
            <h4>Wekida Event Planner</h4>
            <p>Event planning app that helps you organize your next event!</p>
            <div className="technologies">
              <img id="tech" src="images/MongoDB.png" alt="" />
              <img id="tech" src="images/Express.png" alt="" />
              <img id="tech" src="images/React.png" alt="" />
              <img id="tech" src="images/NodeJS.png" alt="" />
            </div>
          </div>
          </div>
        </div>

        {/* <div className="card" ></div>

                <div className="card" ></div> */}
      </div>
    </div>
  );
};

export default Slider;
