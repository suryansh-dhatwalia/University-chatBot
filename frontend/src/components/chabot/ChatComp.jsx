import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  User, 
  LogOut, 
  Menu, 
  X, 
  MessageSquare, 
  Sparkles,
  Smile,
  LogIn
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';


const MessageBubble = ({ message, isOwn, showAvatar }) => {
  return (
    <div className={`flex w-full mb-4 ${isOwn ? 'justify-end' : 'justify-start'} group animate-in fade-in slide-in-from-bottom-2 duration-300`}>
      <div className={`flex max-w-[85%] md:max-w-[70%] ${isOwn ? 'flex-row-reverse' : 'flex-row'} items-end gap-2`}>
        
        {/* Avatar Placeholder */}
        <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold shadow-sm
          ${isOwn 
            ? 'bg-[#3A1F47] text-[#FFF9F6]' 
            : 'bg-[#FFCBDD] text-[#3A1F47]'
          } ${showAvatar ? 'opacity-100' : 'opacity-0'}`}
        >
          {isOwn ? 'Me' : 'AI'} 
        </div>

        {/* Bubble */}
        <div className={`relative px-5 py-3 rounded-2xl shadow-sm text-sm md:text-base leading-relaxed break-words
          ${isOwn 
            ? 'bg-[#3A1F47] text-[#FFF9F6] rounded-br-none' 
            : 'bg-white text-[#3A1F47] border border-[#FFCBDD]/30 rounded-bl-none'
          }`}
        >
          {message.text}
          <div className={`text-[10px] mt-1 opacity-60 ${isOwn ? 'text-right' : 'text-left'}`}>
             {message.timestamp 
                ? message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
                : 'Just now'}
          </div>
        </div>
      </div>
    </div>
  );
};

const ProfileModal = ({ user, onClose, onLogout }) => {
  const navigate = useNavigate();
  if (!user) return null;

  return (
    <div className="absolute top-16 right-4 z-50 w-72 bg-white rounded-3xl shadow-xl border border-[#FFCBDD]/50 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
      <div className="bg-[#3A1F47] p-6 text-[#FFF9F6] relative overflow-hidden">
        {/* Decorative circle */}
        <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#FFCBDD] rounded-full opacity-20 blur-xl"></div>
        
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#FFF9F6] text-[#3A1F47] flex items-center justify-center text-xl font-bold shadow-lg">
            {user.username.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <h3 className="font-bold text-lg">{user.name}</h3>
            <p className="text-xs opacity-70 font-mono truncate w-32">@{user.username}</p>
          </div>
        </div>
      </div>
      
      <div className="p-4 bg-[#FFF9F6]">
        <div className="space-y-1">
          <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#FFCBDD]/30 shadow-sm">
            <div className="flex items-center gap-2 text-[#3A1F47]">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
              <span className="text-sm font-medium">Status</span>
            </div>
            <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full">Online</span>
          </div>
        </div>

        <button 
          onClick={()=>{navigate("/")}}
          className="mt-4 w-full flex items-center justify-center gap-2 p-3 rounded-xl text-red-500 hover:bg-red-50 hover:text-red-600 transition-colors font-medium text-sm"
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default function ChatComp() {
  
  const [user, setUser] = useState({ 
    id: 'local-user-1', 
    name: 'Local User', 
    username: 'dev_user' 
  });
  
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Welcome to the local version of the chat app!",
      uid: 'system',
      timestamp: new Date(Date.now() - 60000), // 1 min ago
      type: 'text'
    },
    {
      id: 2,
      text: "Authentication is currently handled locally.",
      uid: 'system',
      timestamp: new Date(),
      type: 'text'
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const scrollRef = useRef(null);

  // Scroll to bottom on new message
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // --- Handlers ---

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim() || !user) return;

    const newMessage = {
      id: Date.now(), // simple local ID
      text: inputText,
      uid: user.id,
      timestamp: new Date(),
      type: 'text'
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputText('');
  };

  const handleLogin = () => {
    // Mock login
    setUser({ 
      id: 'local-user-1', 
      name: 'Local User', 
      username: 'dev_user' 
    });
  };

  const handleLogout = () => {
    setUser(null);
    setIsProfileOpen(false);
  };

  return (
    <div className="flex h-screen w-full bg-[#FFF9F6] text-[#3A1F47] font-sans overflow-hidden selection:bg-[#FFCBDD]/40">
      
      {/* --- Sidebar (Desktop) --- */}
      <aside className="hidden md:flex w-80 flex-col border-r border-[#3A1F47]/5 bg-white/50 backdrop-blur-sm">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-[#3A1F47] rounded-xl flex items-center justify-center text-[#FFF9F6]">
              <Sparkles size={20} />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">ChatBot</h1>
          </div>

          <button className="w-full bg-[#3A1F47] text-[#FFF9F6] py-3 px-4 rounded-xl font-medium shadow-lg shadow-[#3A1F47]/20 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2">
            <MessageSquare size={18} />
            New Conversation
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 space-y-2">
          <div className="px-2 pb-2 text-xs font-bold uppercase tracking-wider opacity-50">History</div>
          {[1, 2, 3].map((i) => (
            <button key={i} className="w-full text-left p-3 rounded-lg hover:bg-[#FFCBDD]/20 transition-colors group">
              <div className="font-medium truncate">Previous Chat {i}</div>
              <div className="text-xs opacity-50 truncate">A simple conversation about design...</div>
            </button>
          ))}
        </div>
  
      </aside>

      {/* --- Main Chat Area --- */}
      <main className="flex-1 flex flex-col relative h-full">
        
        {/* Header */}
        <header className="h-16 md:h-20 flex items-center justify-between px-4 md:px-8 border-b border-[#3A1F47]/5 bg-[#FFF9F6]/80 backdrop-blur-md z-20">
          <div className="flex items-center gap-3">
             <button className="md:hidden p-2 -ml-2 hover:bg-[#3A1F47]/5 rounded-full" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
               <Menu size={24} />
             </button>
             <div className="md:hidden flex items-center gap-2">
                <div className="w-8 h-8 bg-[#3A1F47] rounded-lg flex items-center justify-center text-[#FFF9F6]">
                  <Sparkles size={16} />
                </div>
                <span className="font-bold text-lg">ChatBot</span>
             </div>
             <div className="hidden md:block">
               <h2 className="font-bold text-lg">General Room</h2>
               <p className="text-xs opacity-60 flex items-center gap-1">
                 <span className="w-2 h-2 rounded-full bg-green-500"></span>
                 Local Environment
               </p>
             </div>
          </div>

          <div className="relative">
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-2 bg-white pl-2 pr-4 py-1.5 rounded-full border border-[#FFCBDD]/50 shadow-sm hover:shadow-md transition-all"
            >
              <div className="w-8 h-8 rounded-full bg-[#3A1F47] text-[#FFF9F6] flex items-center justify-center text-sm font-bold">
                {user.username.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm font-medium hidden sm:block">My Profile</span>
            </button>
            {isProfileOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)}></div>
                <ProfileModal 
                  user={user} 
                  onClose={() => setIsProfileOpen(false)} 
                  onLogout={handleLogout} 
                />
              </>
            )}
          </div>
        </header>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6 custom-scrollbar bg-gradient-to-b from-[#FFF9F6] to-white">
          <div className="max-w-3xl mx-auto space-y-6 pb-20">
            {/* Welcome Message */}
            <div className="flex flex-col items-center justify-center py-10 text-center space-y-4 opacity-80">
               <div className="w-20 h-20 bg-[#FFCBDD]/30 rounded-full flex items-center justify-center mb-2">
                 <Sparkles size={40} className="text-[#3A1F47]" />
               </div>
               <h3 className="text-xl font-bold">Welcome to your AI Companion</h3>
               <p className="max-w-xs text-sm opacity-60">
                 Ask me anything. The theme matches your request perfectly! (Local Mode)
               </p>
            </div>

            {messages.map((msg, idx) => {
              const isOwn = msg.uid === user.id;
              const showAvatar = !messages[idx + 1] || messages[idx + 1].uid !== msg.uid;
              return (
                <MessageBubble 
                  key={msg.id} 
                  message={msg} 
                  isOwn={isOwn} 
                  showAvatar={showAvatar}
                />
              );
            })}
            <div ref={scrollRef}></div>
          </div>
        </div>

        {/* Input Area */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#FFF9F6] via-[#FFF9F6] to-transparent z-20">
          <div className="max-w-3xl mx-auto">
             <form onSubmit={handleSendMessage} className="relative group">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type your message..."
                  className="w-full bg-white border-2 border-[#FFCBDD]/30 text-[#3A1F47] placeholder-[#3A1F47]/30 rounded-full py-4 pl-6 pr-32 shadow-lg shadow-[#3A1F47]/5 focus:outline-none focus:border-[#3A1F47] focus:ring-1 focus:ring-[#3A1F47] transition-all"
                />
                <div className="absolute right-2 top-2 bottom-2 flex items-center gap-1">
                  <button type="button" className="p-2 text-[#3A1F47]/40 hover:bg-[#FFCBDD]/20 rounded-full transition-colors">
                     <Smile size={20} />
                  </button>
                  <button 
                    type="submit" 
                    disabled={!inputText.trim()}
                    className="bg-[#3A1F47] text-[#FFF9F6] p-2.5 rounded-full hover:bg-[#2a1635] disabled:opacity-50 disabled:hover:bg-[#3A1F47] transition-all shadow-md transform active:scale-95"
                  >
                    <Send size={18} />
                  </button>
                </div>
             </form>
             <div className="text-center mt-2">
               <p className="text-[10px] opacity-40">AI-powered chat • Local Mode</p>
             </div>
          </div>
        </div>

      </main>

      {/* --- Mobile Menu Overlay --- */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-[#3A1F47]/20 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="absolute top-0 left-0 bottom-0 w-3/4 max-w-xs bg-white shadow-2xl p-6 animate-in slide-in-from-left duration-300">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold">Menu</h2>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-[#FFCBDD]/20 rounded-full">
                <X size={20} />
              </button>
            </div>
            <nav className="space-y-4">
              <button className="flex items-center gap-3 w-full p-3 bg-[#3A1F47] text-[#FFF9F6] rounded-xl">
                 <MessageSquare size={18} />
                 New Chat
              </button>
              <div className="border-t border-[#3A1F47]/10 my-4"></div>
              {[1, 2, 3].map(i => (
                <div key={i} className="p-3 rounded-lg hover:bg-[#FFCBDD]/20 cursor-pointer">
                  History Item {i}
                </div>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* --- Global Styles --- */}
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: rgba(58, 31, 71, 0.1);
          border-radius: 20px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: rgba(58, 31, 71, 0.2);
        }
      `}</style>
    </div>
  );
}