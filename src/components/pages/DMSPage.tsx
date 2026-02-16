import { motion } from 'motion/react';
import { PageType } from '../../App';
import { Send, Search } from 'lucide-react';
import { Button } from '../ui/button';

interface DMSPageProps {
  onNavigate: (page: PageType) => void;
}

export function DMSPage({ onNavigate }: DMSPageProps) {
  const conversations = [
    { name: 'Alex Rivera', lastMessage: 'Sounds great! Let me work on...', time: '5m', unread: 2, online: true },
    { name: 'Maria Santos', lastMessage: "I've sent the files over", time: '1h', unread: 0, online: true },
    { name: 'James Chen', lastMessage: 'Thanks for the feedback!', time: '3h', unread: 0, online: false },
    { name: 'Emily Davis', lastMessage: 'When can we schedule...', time: '1d', unread: 1, online: false },
  ];

  const messages = [
    { sender: 'Alex Rivera', text: "Hey! I've finished the initial concepts", time: '10:30 AM', isMine: false },
    { sender: 'You', text: 'These look amazing! I love the color palette', time: '10:32 AM', isMine: true },
    { sender: 'Alex Rivera', text: 'Great! Should I proceed with the full design?', time: '10:35 AM', isMine: false },
    { sender: 'You', text: "Yes, please go ahead. Can't wait to see it!", time: '10:37 AM', isMine: true },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-[1400px] mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Direct <span className="text-[#39D353]">Messages</span>
          </h1>
          <p className="text-xl text-gray-300">
            Stay connected with your creators and clients
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 h-[600px]">
          {/* Conversations List */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl overflow-hidden"
          >
            <div className="p-4 border-b border-[#2a2d34]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search messages..."
                  className="w-full bg-[#0B0D10] border border-[#2a2d34] rounded-xl pl-10 pr-4 py-2 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#39D353]"
                />
              </div>
            </div>

            <div className="overflow-y-auto h-[calc(100%-80px)]">
              {conversations.map((conv, idx) => (
                <button
                  key={idx}
                  className={`w-full p-4 border-b border-[#2a2d34] hover:bg-[#0B0D10] transition-all text-left ${
                    idx === 0 ? 'bg-[#0B0D10]' : ''
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="relative">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#39D353] to-[#2ec248] rounded-full"></div>
                      {conv.online && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#39D353] border-2 border-[#1a1d24] rounded-full"></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-white font-semibold truncate">{conv.name}</p>
                        <span className="text-xs text-gray-400">{conv.time}</span>
                      </div>
                      <p className="text-sm text-gray-400 truncate">{conv.lastMessage}</p>
                    </div>
                    {conv.unread > 0 && (
                      <div className="w-6 h-6 bg-[#39D353] rounded-full flex items-center justify-center text-black text-xs font-bold">
                        {conv.unread}
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Active Chat */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2 bg-[#1a1d24] border border-[#2a2d34] rounded-2xl flex flex-col"
          >
            {/* Chat Header */}
            <div className="p-4 border-b border-[#2a2d34] flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-[#39D353] to-[#2ec248] rounded-full"></div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#39D353] border-2 border-[#1a1d24] rounded-full"></div>
              </div>
              <div>
                <p className="text-white font-semibold">Alex Rivera</p>
                <p className="text-sm text-[#39D353]">Online</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.isMine ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-md rounded-2xl px-4 py-3 ${
                    msg.isMine
                      ? 'bg-[#39D353] text-black'
                      : 'bg-[#0B0D10] border border-[#2a2d34] text-white'
                  }`}>
                    <p className="text-sm mb-1">{msg.text}</p>
                    <p className={`text-xs ${msg.isMine ? 'text-black/70' : 'text-gray-400'}`}>
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-[#2a2d34]">
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Type your message..."
                  className="flex-1 bg-[#0B0D10] border border-[#2a2d34] rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#39D353]"
                />
                <Button className="bg-[#39D353] hover:bg-[#2ec248] text-black font-semibold rounded-xl px-6">
                  <Send className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}