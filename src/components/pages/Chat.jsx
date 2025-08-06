import "@chatscope/chat-ui-kit-styles/dist/default/styles.min.css";
import {
  MainContainer,
  ChatContainer,
  MessageList,
  Message,
  MessageInput,
  MessageSeparator,
} from "@chatscope/chat-ui-kit-react";
import { useEffect, useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

export const ChatBot = () => {
  const [userInput, setUserInput] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [username, setUsername] = useState("");

  const genAI = new GoogleGenerativeAI(import.meta.env.VITE_API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  useEffect(() => {
    // Get current logged-in user from localStorage
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.username) {
      setUsername(user.username);
      const savedChats = JSON.parse(localStorage.getItem(`chatHistory_${user.username}`)) || [];
      setChatHistory(savedChats);
    }
  }, []);

  // Save chat to localStorage
  const saveChatToStorage = (updatedChat) => {
    if (username) {
      localStorage.setItem(`chatHistory_${username}`, JSON.stringify(updatedChat));
    }
  };

  const handleUserInput = (value) => {
    setUserInput(value);
  };

  const sendMessage = async (messageText) => {
    if (messageText.trim() === "") return;

    try {
      const result = await model.generateContent(messageText);
      const response = result.response;
      const botReply = response.text();

      const updatedChat = [
        ...chatHistory,
        { type: "user", message: messageText },
        { type: "bot", message: botReply },
      ];

      setChatHistory(updatedChat);
      saveChatToStorage(updatedChat);
      setUserInput("");
    } catch (error) {
      console.log("Error occurred while fetching:", error);
    }
  };

  const handleDeleteHistory = () => {
    if (username) {
      localStorage.removeItem(`chatHistory_${username}`);
      setChatHistory([]);
    }
  };

  return (
    <div style={{ position: "relative", height: "600px" }}>
      <MainContainer>
        <ChatContainer>
          <MessageList>
            <MessageSeparator content={`Chat with AI (User: ${username})`} />
            {chatHistory.map((item, i) => (
              <Message
                key={i}
                model={{
                  message: item.message,
                  sender: item.type,
                  sentTime: "just now",
                  direction: item.type === "user" ? "outgoing" : "incoming",
                }}
              />
            ))}
          </MessageList>
          <MessageInput
            placeholder="Type message here"
            value={userInput}
            onChange={(value) => handleUserInput(value)}
            onSend={sendMessage}
          />
        </ChatContainer>
      </MainContainer>

      <div className="text-center mt-4">
        <button
          onClick={handleDeleteHistory}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Clear Chat History
        </button>
      </div>
    </div>
  );
};
