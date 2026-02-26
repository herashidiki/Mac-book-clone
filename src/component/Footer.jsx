// import {footerLinks} from "../constants/index.js";
import { footerLinks } from "./constant"

const Footer = () => {
  return (
    <footer className="bg-black text-white px-5 sm:px-10 py-10">
      {/* Info Section */}
      <div className="info flex flex-col sm:flex-row items-center sm:justify-between gap-4 sm:gap-0 mb-6 text-center sm:text-left">
        <p className="text-sm sm:text-base max-w-md">
          More ways to shop: Find an Apple Store or other retailer near you. Or call 000800 040 1966.
        </p>
        <img src="/logo.svg" alt="Apple logo" className="h-8 sm:h-10" />
      </div>

      <hr className="border-gray-700 mb-6" />

      {/* Links Section */}
      <div className="links flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0 text-sm sm:text-base">
        <p className="text-center sm:text-left">
          Copyright © 2024 Apple Inc. All rights reserved.
        </p>

        <ul className="flex flex-wrap justify-center sm:justify-end gap-3 sm:gap-5">
          {footerLinks.map(({ label, link }) => (
            <li key={label}>
              <a href={link} className="hover:underline">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
