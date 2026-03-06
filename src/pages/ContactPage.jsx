import React, { useState } from "react";

export const ContactPage = () => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${name}! Your message: "${message}" has been sent.`);
    setName("");
    setMessage("");
  };

  return (
    <>
      <main>
        <form
          className="mt-5"
          onSubmit={handleSubmit}
        >
          <div className="mb-3">
            <label className="form-label">Name:</label>
            <input
              type="text"
              value={name}
              className="form-control"
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Message:</label>
            <textarea
              value={message}
              className="form-control"
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 mt-2"
          >
            Send
          </button>
        </form>
      </main>
    </>
  );
};
