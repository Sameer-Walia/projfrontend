import axios from "axios";
import React, { useState } from "react";

const AIChatbox = () =>
{
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");

    const handleSend = async () =>
    {
        setInput("");

        const text = input.trim();
        if (!text) return; // stop if message is empty

        // input.trim() → removes extra spaces from the beginning and end of your text.
        // Example: " hello ".trim() → "hello"
        // Example: " ".trim() → "" (empty string)
        // !input.trim() → checks if the trimmed input is empty (falsy value).
        // return; → stops the function right there (doesn’t send anything).

        setMessages([...messages, { sender: "user", text }]);
        // both up and below lines are correct
        // setMessages((prev) => [...prev, { sender: "user", text }]);
        // Works fine for adding a user message most of the time, because the update doesn’t depend on any other simultaneous changes.

        try
        {
            const res = await axios.post(`${process.env.REACT_APP_APIURL}/api/chat`, { message: text });
            const botMessage = { sender: "bot", text: res.data.reply };
            // prev contains all messages in the chat so far, both user and AI messages.
            setMessages((prev) => [...prev, botMessage]);
            // This is safer when state depends on the previous state, especially if multiple messages are added quickly.
        }
        catch (err)
        {
            setMessages((prev) => [...prev, { sender: "bot", text: "Error connecting " }]);
        }
    }

    // setMessages((prev) => [...prev, { sender: "bot", text: "Error connecting " }]);
    // prev is just a name
    // It represents the current / latest messages array.
    // Could be called anything, e.g. (current) or(oldMessages).
    // [...prev, { sender: "bot", text: "Error connecting " }]
    // ...prev copies all previous messages.
    // Then it adds a new message object for the bot saying "Error connecting ".
    // Why we use this function form instead of[...messages, ...]
    // React state updates are asynchronous.
    // If two updates happen quickly, messages might not be up - to - date.
    // Using the function (prev) => ... guarantees you’re appending to the latest messages array.

    return (
        <div className="chatbox ">
            <h2>🤖 AI Chatbox</h2>
            <div className="chat-window">
                {messages.map((msg, index) => (
                    <div key={index} className={`message ${msg.sender}`}>
                        {msg.text}
                    </div>
                ))}
            </div>

            <div className="input-area">
                <input
                    type="text"
                    placeholder="Ask something..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                />
                <button onClick={handleSend}>Send</button>
            </div>
        </div>
    );
};

export default AIChatbox;
