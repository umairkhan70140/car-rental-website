import React from "react";
import { assets } from "../assets/Assets/assets";

function Footer() {
  const linkSections = [
    {
      title: "Quick Links",
      links: ["Home", "Browse Cars", "List Your Car", "About Us"],
    },
    {
      title: "Resources",
      links: [
        "Help Center",
        "Privacy Policy",
        "Terms of Service",
        "Insurance",
      ],
    },
    {
      title: "Contact",
      links: [
        "1234 Luxury Drive",
        "San Francisco, CA 17590",
        "info@example.com",
      ],
    },
  ];

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-20 text-sm text-gray-500">
      <div className="flex flex-col md:flex-row items-start justify-between gap-10 py-10 border-b border-gray-300">
        {/* Logo & Description */}
        <div>
          <img
            src={assets.logo}
            alt="logo"
            className="h-8 md:h-9"
          />

          <p className="max-w-80 mt-3">
            Premium car rental service with a wide selection of luxury and
            everyday vehicles for all your driving needs.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-6">
            <a href="#">
              <img
                src={assets.facebook_logo}
                alt="Facebook"
                className="w-5 h-5"
              />
            </a>

            <a href="#">
              <img
                src={assets.instagram_logo}
                alt="Instagram"
                className="w-5 h-5"
              />
            </a>

            <a href="#">
              <img
                src={assets.twitter_logo}
                alt="Twitter"
                className="w-5 h-5"
              />
            </a>

            <a href="#">
              <img
                src={assets.gmail_logo}
                alt="Gmail"
                className="w-5 h-5"
              />
            </a>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-between w-full md:w-[45%] gap-5">
          {linkSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-base font-medium text-gray-800 uppercase mb-2">
                {section.title}
              </h3>

              <ul className="space-y-2">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <a href="#" className="hover:underline transition">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-2 py-6">
        <p>
          © {new Date().getFullYear()} Brand. All rights reserved.
        </p>

        <ul className="flex items-center gap-4">
          <li>
            <a href="#">Privacy</a>
          </li>

          <li>
            <a href="#">Terms</a>
          </li>

          <li>
            <a href="#">Cookies</a>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Footer;