import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { SiteLayout } from "@/components/layout/site-layout";
import { BrandCard } from "@/components/ui/brand-card";
import { BrandButton } from "@/components/ui/brand-button";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";

type Conversation = {
  peerId: string;
  peerName: string;
  lastMessage?: string;
  avatar?: string | null;
};

type Message = {
  id: number;
  sender_id: string;
  receiver_id: string;
  content: string;
  created_at: string;
};

const MessagesPage = () => {
  const { user } = useAuth();
  const location = useLocation() as { state?: { peerId?: string; peerName?: string } };
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activePeerId, setActivePeerId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (location.state?.peerId) {
      setActivePeerId(location.state.peerId);
    }
  }, [location.state]);

  useEffect(() => {
    const loadConversations = async () => {
      if (!user) return;
      setLoading(true);

      const { data, error } = await supabase
        .from("messages")
        .select("sender_id, receiver_id, content, created_at")
        .or(`sender_id.eq.${user.id},receiver_id.eq.${user.id}`)
        .order("created_at", { ascending: false });

      if (error) {
        console.error(error);
        setLoading(false);
        return;
      }

      const peers = new Map<string, Conversation>();
      for (const m of data ?? []) {
        const peerId = m.sender_id === user.id ? m.receiver_id : m.sender_id;
        if (!peers.has(peerId)) {
          peers.set(peerId, {
            peerId,
            peerName: "Member",
            lastMessage: m.content,
          });
        }
      }

      const peerIds = Array.from(peers.keys());
      if (peerIds.length > 0) {
        const { data: profiles } = await supabase
          .from("profiles")
          .select("id, display_name")
          .in("id", peerIds);

        for (const p of profiles ?? []) {
          const entry = peers.get(p.id);
          if (entry) {
            entry.peerName = p.display_name ?? "Member";
          }
        }
      }

      const list = Array.from(peers.values());
      setConversations(list);
      if (!activePeerId && list.length > 0) {
        setActivePeerId(list[0].peerId);
      }
      setLoading(false);
    };

    loadConversations();
  }, [user, activePeerId]);

  useEffect(() => {
    const loadMessages = async () => {
      if (!user || !activePeerId) {
        setMessages([]);
        return;
      }

      const { data, error } = await supabase
        .from("messages")
        .select("*")
        .or(
          `and(sender_id.eq.${user.id},receiver_id.eq.${activePeerId}),and(sender_id.eq.${activePeerId},receiver_id.eq.${user.id})`,
        )
        .order("created_at", { ascending: true });

      if (error) {
        console.error(error);
        return;
      }

      setMessages(data ?? []);
    };

    loadMessages();
  }, [user, activePeerId]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !activePeerId || !input.trim()) return;

    const { error } = await supabase.from("messages").insert({
      sender_id: user.id,
      receiver_id: activePeerId,
      content: input.trim(),
    });

    if (error) {
      console.error(error);
      alert("Unable to send message.");
      return;
    }

    setInput("");

    const { data } = await supabase
      .from("messages")
      .select("*")
      .or(
        `and(sender_id.eq.${user.id},receiver_id.eq.${activePeerId}),and(sender_id.eq.${activePeerId},receiver_id.eq.${user.id})`,
      )
      .order("created_at", { ascending: true });

    setMessages(data ?? []);
  };

  const activeConversation = conversations.find(
    (c) => c.peerId === activePeerId,
  );

  return (
    <SiteLayout>
      <div className="px-6 py-12 max-w-6xl mx-auto grid gap-6 lg:grid-cols-[280px_1fr]">
        <div className="space-y-4">
          <div>
            <p className="text-xs tracking-[0.4em] text-gold uppercase">
              Messages
            </p>
            <h2 className="text-2xl font-serif mt-2">Conversations</h2>
          </div>
          {loading ? (
            <div className="text-white/60 py-8 text-sm">Loading...</div>
          ) : conversations.length === 0 ? (
            <div className="text-white/60 py-8 text-sm">
              No conversations yet. Start by messaging a match.
            </div>
          ) : (
            <div className="space-y-3">
              {conversations.map((conversation) => (
                <button
                  key={conversation.peerId}
                  onClick={() => setActivePeerId(conversation.peerId)}
                  className={`w-full rounded-2xl border px-4 py-3 text-left flex gap-3 items-center transition ${
                    activePeerId === conversation.peerId
                      ? "border-gold bg-gold/10"
                      : "border-white/10 hover:border-white/30"
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-xs text-white/60">
                    {conversation.peerName.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold">{conversation.peerName}</p>
                    {conversation.lastMessage && (
                      <p className="text-sm text-white/60 line-clamp-1">
                        {conversation.lastMessage}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
        <BrandCard className="flex flex-col h-[600px]">
          <div className="flex-1 overflow-y-auto space-y-4">
            {activeConversation ? (
              <>
                <div className="text-center text-white/50 text-sm">
                  Messages with {activeConversation.peerName}
                </div>
                {messages.map((m) => {
                  const isMe = m.sender_id === user?.id;
                  return (
                    <div
                      key={m.id}
                      className={`flex ${
                        isMe ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-xs px-4 py-3 rounded-2xl text-sm ${
                          isMe
                            ? "bg-gold/20 text-white rounded-br-sm"
                            : "bg-white/5 text-white/80 rounded-bl-sm"
                        }`}
                      >
                        {m.content}
                      </div>
                    </div>
                  );
                })}
              </>
            ) : (
              <div className="flex h-full items-center justify-center text-white/50 text-sm">
                Select a conversation
              </div>
            )}
          </div>
          <form className="mt-6 flex gap-3" onSubmit={handleSend}>
            <input
              type="text"
              placeholder="Type a message..."
              className="flex-1 rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-gold"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <BrandButton type="submit" disabled={!activePeerId}>
              Send
            </BrandButton>
          </form>
        </BrandCard>
      </div>
    </SiteLayout>
  );
};

export default MessagesPage;

