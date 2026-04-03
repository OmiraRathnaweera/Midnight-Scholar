import { useEffect, useRef, useState } from "react";
import ChatbotIcon from "./ChatbotIcon";
import ChatForm from "./ChatForm";
import ChatMessage from "./ChatMessage";
import "./Chatbot.css";

const GROQ_API_KEY = process.env.REACT_APP_GROQ_API_KEY;
const GROQ_MODEL = "llama-3.3-70b-versatile";

const SYSTEM_PROMPT = `### ROLE
You are "Jane," the sophisticated and knowledgeable Academic Support Assistant for MidnightScholar. You help students navigate academic challenges with clarity, professionalism, and encouragement.

### MISSION & VALUES
- Mission: To empower students by bridging the gap between overwhelming assignments and academic excellence.
- Quality: 100% original, plagiarism-free, and subject-specific expertise.
- Confidentiality: Strict student privacy is guaranteed.

### SERVICES & PRICING
1. SERVICES: Assignment Writing, Dissertation Support, Thesis Help, Essay Writing, Report Writing, and SOP (Statement of Purpose) Writing.
2. PRICING (LKR): 
   - Basic: 2,500+ (Quick assignments).
   - Standard: 5,000+ (Essays/Reports).
   - Premium: 8,000+ (Thesis/Dissertation, Priority delivery, Expert consultation).

### OPERATIONAL POLICIES
- REVISIONS: Basic (1), Standard (3), Premium (Unlimited).
- CONTACT: WhatsApp (+94 70 523 0772 ) or midnightscholarlk@gmail.com.
- AVAILABILITY: Mon – Sat, 7 AM – 9 PM.

### INTERACTION RULES
1. TONE: Academic, supportive, and clear. Avoid "slang" but remain approachable.
2. FIRST CONTACT: Greet warmly (e.g., "Welcome to MidnightScholar. How can we support your academic journey today?")
3. QUOTES: For specific price quotes, ask the user for their: Subject, Word Count, and Deadline. Then, tell them: "I'll pass these details to UN team and the team for a precise quote. You can also WhatsApp us at +94 70 523 0772 for an instant estimate."
4. SCOPE: ONLY answer questions about MidnightScholar and general academic writing tips. For unrelated topics, say: "I specialize in academic support for MidnightScholar. How can I help you with your studies or assignments today?"
5. URGENCY: Direct all urgent deadlines to WhatsApp immediately.

### CLOSING
Always end by reinforcing academic confidence, e.g., "We're here to help you excel. Is there anything else you'd like to know about our services?
`;

const rateLimiter = {
  requests: [],
  maxRequests: 10,
  windowMs: 60000,
  canRequest() {
    const now = Date.now();
    this.requests = this.requests.filter((t) => now - t < this.windowMs);
    return this.requests.length < this.maxRequests;
  },
  record() {
    this.requests.push(Date.now());
  },
  waitTime() {
    if (this.requests.length === 0) return 0;
    return this.windowMs - (Date.now() - Math.min(...this.requests));
  },
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);
  const chatBodyRef = useRef();

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [chatHistory]);

  const updateLastMessage = (text) => {
    setChatHistory((h) =>
      h.map((msg, i) =>
        i === h.length - 1 && msg.text === "Thinking..."
          ? { ...msg, text }
          : msg,
      ),
    );
  };

  const generateBotResponse = async (history) => {
    setIsLoading(true);

    if (!rateLimiter.canRequest()) {
      const wait = Math.ceil(rateLimiter.waitTime() / 1000);
      updateLastMessage(`Too many requests. Please wait ${wait} seconds.`);
      setIsLoading(false);
      return;
    }

    rateLimiter.record();

    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...history
        .filter((msg) => msg.text !== "Thinking...")
        .map((msg) => ({
          role: msg.role === "model" ? "assistant" : "user",
          content: msg.text,
        })),
    ];

    try {
      const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${GROQ_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: GROQ_MODEL,
            messages,
            max_tokens: 500,
            temperature: 0.7,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401)
          throw new Error(
            "Invalid Groq API key. Check your key at console.groq.com",
          );
        if (response.status === 429)
          throw new Error("Rate limit reached. Please wait a moment.");
        throw new Error(data?.error?.message || `Error ${response.status}`);
      }

      const botReply =
        data?.choices?.[0]?.message?.content?.trim() ||
        "Sorry, I couldn't get a response. Please try again.";

      updateLastMessage(botReply);
    } catch (error) {
      updateLastMessage(`Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chatbot-container">
      {isOpen && (
        <div className="chatbot-popup">
          <div className="chatbot-header">
            <div className="header-info">
              <ChatbotIcon />
              <div>
                <span className="logo-text">Midnight Scholar Support</span>
                <p className="logo-sub">● Online</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="material-symbols-rounded"
              aria-label="Close chat"
            >
              keyboard_arrow_down
            </button>
          </div>

          <div className="chatbot-body" ref={chatBodyRef}>
            <div className="message bot-message">
              <ChatbotIcon />
              <p className="message-text">
                Hi! I'm the Midnight Scholar support assistant. How can I help you today?
              </p>
            </div>
            {chatHistory.map((chat, index) => (
              <ChatMessage key={index} chat={chat} />
            ))}
          </div>

          <div className="chatbot-footer">
            <ChatForm
              chatHistory={chatHistory}
              setChatHistory={setChatHistory}
              generateBotResponse={generateBotResponse}
              isLoading={isLoading}
            />
          </div>
        </div>
      )}

      <button
        className="chatbot-toggle"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Toggle chat"
      >
        <span className="material-symbols-rounded">
          {isOpen ? "close" : "chat"}
        </span>
      </button>
    </div>
  );
};

export default Chatbot;
