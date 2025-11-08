import React, { useState } from "react";
import { Box, Paper, IconButton, TextField, List, ListItem, Typography } from "@mui/material";
import ChatIcon from "@mui/icons-material/Chat";
import CloseIcon from "@mui/icons-material/Close";
import SendIcon from "@mui/icons-material/Send";
import { searchByEmbedding, type SearchResult } from "../api/api";

const ChatBot: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const doSearch = async (query: string) => {
    const term = query.trim();
    if (!term) return;
    setLoading(true);
    setError(null);
    setResults([]);
    try {
      const res = await searchByEmbedding(term, 5);
      setResults(res);
    } catch (e: any) {
      setError(e?.message || "Search failed");
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = () => doSearch(q);
  const handleKey = (ev: React.KeyboardEvent<HTMLInputElement>) => {
    if (ev.key === "Enter") {
      ev.preventDefault();
      doSearch(q);
    }
  };

  return (
    <Box sx={{ position: "fixed", right: 16, bottom: 16, zIndex: 1400 }}>
      {!open ? (
        <Paper
          elevation={6}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            p: 1,
            minWidth: 120,
            cursor: "pointer",
          }}
          onClick={() => setOpen(true)}
        >
          <ChatIcon fontSize="small" />
          <Typography variant="button" sx={{ fontSize: 12 }}>
            Search
          </Typography>
        </Paper>
      ) : (
        <Paper
          elevation={12}
          sx={{
            width: 300,
            maxHeight: "60vh",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            p: 1,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 0.5 }}>
            <Typography variant="subtitle2">Search Characters</Typography>
            <IconButton size="small" onClick={() => setOpen(false)}>
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>

          <Box sx={{ display: "flex", gap: 1, mb: 1 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Type a query (e.g. Morty)"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={handleKey}
            />
            <IconButton aria-label="send" size="small" onClick={handleSend} disabled={!q.trim() || loading}>
              <SendIcon fontSize="small" />
            </IconButton>
          </Box>

          <Box sx={{ overflowY: "auto" }}>
            {loading ? (
              <Typography variant="body2" sx={{ p: 1 }}>
                Loading…
              </Typography>
            ) : error ? (
              <Typography variant="body2" color="error" sx={{ p: 1 }}>
                {error}
              </Typography>
            ) : results.length > 0 ? (
              <List dense>
                {results.map((r) => (
                  <ListItem key={r.id} sx={{ py: 0.5 }}>
                    <Typography variant="body2">{r.name}</Typography>
                  </ListItem>
                ))}
              </List>
            ) : (
              <Box sx={{ p: 1 }}>
                <Typography variant="caption" sx={{ color: "text.secondary" }}>
                  Enter a query to search.
                </Typography>
              </Box>
            )}
          </Box>
        </Paper>
      )}
    </Box>
  );
};

export default ChatBot;
