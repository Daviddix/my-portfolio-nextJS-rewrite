"use client";
import React, { useEffect, useRef, useState } from 'react'
import meIcon from "./assets/me-icon.png";
import menuIcon from "./assets/menu-icon.svg";
import Image from 'next/image';

function Header() {
      const [showMobileMenu, setShowMobileMenu] = useState(false);
  const headerRef = useRef(null);
  useEffect(() => {
    makeHeaderStick();
  }, []);
  function closeOnClick() {
    setShowMobileMenu(false);
  }

  function makeHeaderStick() {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 50) {
        // Adjust scroll position as needed
        if (headerRef.current) {
          (headerRef.current as HTMLElement).classList.add("sticky");
        }
      } else {
        if (headerRef.current) {
          (headerRef.current as HTMLElement).classList.remove("sticky");
        }
      }
    });
  }
  const mappedNavLinks = (
    <>
      <a onClick={closeOnClick} href="#home">
        Home
      </a>
      <a onClick={closeOnClick} href="#projects">
        Projects
      </a>
      <Image src={meIcon} alt="image of Nsikan-David" />
      <a onClick={closeOnClick} href="#about">
        About
      </a>
      <a onClick={closeOnClick} href="#contact">
        Contact Me
      </a>
    </>
  );
  return (
    <header ref={headerRef}>
          <nav className={showMobileMenu ? "show" : ""}>
            <ul>
              <button
                onClick={() => {
                  setShowMobileMenu(false);
                }}
              >
                X
              </button>

              {mappedNavLinks}
            </ul>
          </nav>

          <button
            onClick={() => {
              setShowMobileMenu(true);
            }}
            className="menu-btn"
          >
            <Image src={menuIcon} alt="menu icon" />
          </button>
        </header>
  )
}

export default Header