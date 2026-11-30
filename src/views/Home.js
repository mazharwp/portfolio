"use client";

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import Typed from 'typed.js'; // Import Typed.js
import mazharImage from '../assets/images/mazhar.jpeg'; // Adjust path if needed

function Home() {
  const typingRef = useRef(null); // Reference to the typing element

  useEffect(() => {
    const options = {
      strings: ["", "Full Stack Web Developer", "React.js Developer","Next.js Developer","Frontend Developer","Web Developer", "Wordpress Developer","WooCommerce Developer", "Web Designer"], // Updated strings
      typeSpeed: 100,
      backSpeed: 60,
      loop: true,
      showCursor: true,
      cursorChar: '|',
    };

    // Initialize Typed.js
    const typed = new Typed(typingRef.current, options);

    // Cleanup on unmount
    return () => {
      typed.destroy();
    };
  }, []); // Empty dependency array ensures it runs once on mount

  return (
    
<section className="home active section" id="home">
  <div className="container">
    <div className="row">
      <div className="home-info padd-15">
        <h3 className="hello">
          Hello, my name is <span className="name">Mazhar Ali</span>
        </h3>

        <h3 className="my-profession">
          I'm a <span className="typing" ref={typingRef}></span>
          <span className="typed-cursor" aria-hidden="true">|</span>
        </h3>

        <p>
          I'm a passionate Web Developer specializing in PHP, WordPress,
          React.js, and Next.js. I build modern, responsive, and
          high-performance websites and web applications with a strong
          focus on user experience, clean code, and SEO optimization.
          From custom WordPress themes and plugins to dynamic React and
          Next.js applications, I deliver scalable solutions tailored
          to business needs.
        </p>

        <a
          href="/mz_resume.pdf"
          download="Mazhar_Ali_Resume.pdf"
          className="btn"
        >
          Download CV
        </a>
      </div>

      <div className="home-img padd-15">
        <Image
          src={mazharImage}
          alt="Mazhar Ali - Web Developer"
          preload
          style={{ width: 'auto' }}
        />
      </div>
    </div>
  </div>
</section>

  );
}

export default Home;