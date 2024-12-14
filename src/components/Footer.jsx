import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10">
      <div className="max-w-7xl mx-auto px-4">
        {/* Top Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          <div>
            <h4 className="text-gray-100 text-sm font-semibold mb-4">Shop and Learn</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Store</a></li>
              <li><a href="#" className="hover:text-white">Mac</a></li>
              <li><a href="#" className="hover:text-white">iPad</a></li>
              <li><a href="#" className="hover:text-white">iPhone</a></li>
              <li><a href="#" className="hover:text-white">Watch</a></li>
              <li><a href="#" className="hover:text-white">AirPods</a></li>
              <li><a href="#" className="hover:text-white">Accessories</a></li>
              <li><a href="#" className="hover:text-white">Gift Cards</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-100 text-sm font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Apple Music</a></li>
              <li><a href="#" className="hover:text-white">Apple TV+</a></li>
              <li><a href="#" className="hover:text-white">Apple Arcade</a></li>
              <li><a href="#" className="hover:text-white">iCloud</a></li>
              <li><a href="#" className="hover:text-white">Apple Books</a></li>
              <li><a href="#" className="hover:text-white">Apple Podcasts</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-100 text-sm font-semibold mb-4">Apple Store</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Find a Store</a></li>
              <li><a href="#" className="hover:text-white">Today at Apple</a></li>
              <li><a href="#" className="hover:text-white">Apple Camp</a></li>
              <li><a href="#" className="hover:text-white">Ways to Buy</a></li>
              <li><a href="#" className="hover:text-white">Recycling Programme</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-100 text-sm font-semibold mb-4">For Business</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Apple and Business</a></li>
              <li><a href="#" className="hover:text-white">Shop for Business</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-100 text-sm font-semibold mb-4">Apple Values</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Accessibility</a></li>
              <li><a href="#" className="hover:text-white">Environment</a></li>
              <li><a href="#" className="hover:text-white">Privacy</a></li>
              <li><a href="#" className="hover:text-white">Supply Chain</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-100 text-sm font-semibold mb-4">About Apple</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Newsroom</a></li>
              <li><a href="#" className="hover:text-white">Apple Leadership</a></li>
              <li><a href="#" className="hover:text-white">Career Opportunities</a></li>
              <li><a href="#" className="hover:text-white">Investors</a></li>
              <li><a href="#" className="hover:text-white">Events</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Links */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-sm flex flex-col md:flex-row justify-between items-center">
          <p className="mb-4 md:mb-0">Copyright © 2024 Apple Inc. All rights reserved.</p>
          <div className="space-x-4">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Use</a>
            <a href="#" className="hover:text-white">Sales Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
