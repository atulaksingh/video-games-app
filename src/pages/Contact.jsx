import React from "react";
import Header from "../components/Header";

function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-bgStart to-bgEnd">
      <Header />

      <div className="px-6 mt-16 flex justify-center">
        <div className="w-full max-w-3xl">
          <h2 className="text-white font-heading text-2xl mb-2">
            GET IN TOUCH
          </h2>

          <p className="text-textLight text-sm mb-6 max-w-xl">
            Trysail transom furl Sea Legs scallywag Jack Ketch chandler mizzenmast
            reef sails skysail. Shiver me timbers loot bucko belaying pin Sea Legs
            boom gunwalls booty jury mast fore.
          </p>

          <div className="bg-panel p-6 rounded-md">
            <h4 className="text-white font-heading mb-4">
              Contact Form
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-xs text-textLight block mb-1">
                  Name *
                </label>
                <input className="w-full bg-inputBg p-2 rounded text-white" />
              </div>

              <div>
                <label className="text-xs text-textLight block mb-1">
                  Email Address *
                </label>
                <input className="w-full bg-inputBg p-2 rounded text-white" />
              </div>
            </div>

            <div className="mb-4">
              <label className="text-xs text-textLight block mb-1">
                Message *
              </label>
              <textarea
                rows="4"
                className="w-full bg-inputBg p-2 rounded text-white resize-none"
              />
            </div>

            <div className="flex justify-end">
              <button className="bg-accent px-6 py-2 rounded text-white text-sm">
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
