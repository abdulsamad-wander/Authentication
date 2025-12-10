import { useState } from "react";
import { Search, MoreVertical, MessageCircle, Circle } from "lucide-react";

export default function HomeChat() {
  const [selectedChat, setSelectedChat] = useState(null);

  const chats = [
    {
      id: 1,
      name: "Ali Khan",
      lastMessage: "Sure, I can help you learn React!",
      time: "09:41 AM",
      online: true,
    },
    {
      id: 2,
      name: "Sara Ahmed",
      lastMessage: "When are you free for skill swap?",
      time: "Yesterday",
      online: false,
    },
    {
      id: 3,
      name: "John Smith",
      lastMessage: "Thanks! That was helpful.",
      time: "Mon",
      online: true,
    },
  ];

  return (
    <div className="h-screen flex bg-gray-900 text-white">

      {/* ------------- LEFT SIDEBAR (CHATS) ------------- */}
      <div className="w-full md:w-1/3 lg:w-1/4 border-r border-gray-700 bg-gray-800/40 backdrop-blur-xl">

        {/* PROFILE HEADER */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <h1 className="text-xl font-bold text-green-400">Local Skills Swap</h1>
          <MoreVertical className="text-gray-400 cursor-pointer" />
        </div>

        {/* SEARCH BAR */}
        <div className="px-4 py-3">
          <div className="flex items-center bg-gray-700 px-3 py-2 rounded-lg">
            <Search className="text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search chats..."
              className="bg-transparent outline-none text-sm w-full px-2 text-gray-200"
            />
          </div>
        </div>

        {/* CHAT LIST */}
        <div className="overflow-y-auto h-[calc(100vh-150px)]">
          {chats.map((chat) => (
            <div
              key={chat.id}
              onClick={() => setSelectedChat(chat)}
              className={`flex items-center gap-3 p-4 cursor-pointer border-b border-gray-800 
              hover:bg-gray-700/40 transition 
              ${selectedChat?.id === chat.id ? "bg-gray-700/60" : ""}`}
            >
              {/* Avatar circle */}
              <div className="relative">
                <div className="w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center text-lg font-semibold">
                  {chat.name.charAt(0)}
                </div>
                {chat.online && (
                  <Circle className="w-3 h-3 text-green-400 absolute bottom-0 right-0" fill="green" />
                )}
              </div>

              {/* Chat Info */}
              <div className="flex-1">
                <h3 className="font-semibold text-white">{chat.name}</h3>
                <p className="text-gray-400 text-xs truncate w-48">
                  {chat.lastMessage}
                </p>
              </div>

              {/* Time */}
              <span className="text-xs text-gray-500">{chat.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ------------- RIGHT CHAT PANEL ------------- */}
      <div className="hidden md:flex flex-col flex-1 bg-gray-900/60 backdrop-blur-lg">

        {/* If no chat selected */}
        {!selectedChat ? (
          <div className="flex flex-col justify-center items-center h-full text-gray-400">
            <MessageCircle className="w-16 h-16 text-gray-600" />
            <h2 className="text-xl font-semibold mt-3">
              Select a conversation to start chatting
            </h2>
          </div>
        ) : (
          <>
            {/* CHAT HEADER */}
            <div className="p-4 border-b border-gray-800 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">{selectedChat.name}</h2>
                <p className="text-sm text-gray-400">
                  {selectedChat.online ? "Online" : "Offline"}
                </p>
              </div>
              <MoreVertical className="text-gray-400 cursor-pointer" />
            </div>

            {/* EMPTY CHAT AREA / can replace with messages */}
            <div className="flex flex-col justify-center items-center flex-1 text-gray-500">
              <p className="text-sm">Chat with {selectedChat.name} will appear here.</p>
            </div>

            {/* MESSAGE INPUT BAR */}
            <div className="border-t border-gray-800 p-4 flex items-center gap-3 bg-gray-800/40">
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 px-4 py-2 rounded-lg bg-gray-700 text-white focus:ring-2 focus:ring-green-500 outline-none"
              />
              <button className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg font-medium transition">
                Send
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
