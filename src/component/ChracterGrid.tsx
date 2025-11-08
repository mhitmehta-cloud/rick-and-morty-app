import React, { useMemo, useState } from "react";
import Container from "@mui/material/Container";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import Typography from "@mui/material/Typography";
import Pagination from "@mui/material/Pagination";
import CharacterCard from "./CharacterCard";
import { useCharacters } from "../hooks/useCharacters";

const PAGE_SIZE_DEFAULT = 10;

const CharacterGrid: React.FC = () => {
    const { characters, loading, error, addNote } = useCharacters();
    const [page, setPage] = useState<number>(1);
    const pageSize = PAGE_SIZE_DEFAULT;

    const list = Array.isArray(characters) ? characters : [];
    const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
    if (page > totalPages) setPage(totalPages);

    const visible = useMemo(() => {
        const start = (page - 1) * pageSize;
        return list.slice(start, start + pageSize);
    }, [list, page, pageSize]);

    if (loading) {
        return (
            <div style={{ display: "flex", justifyContent: "center", marginTop: 48 }}>
                <CircularProgress />
            </div>
        );
    }

    if (error) {
        return <Alert severity="error">{error}</Alert>;
    }

    return (
        <Container>
            <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                margin: "16px 0"
            }}>
                <Typography variant="h6">Characters</Typography>
                <Typography variant="body2" color="text.secondary">
                    Showing {visible.length} of {list.length}
                </Typography>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                {visible.map((ch) => (
                    <div key={ch.id} style={{ flex: "0 1 19%", minWidth: 200 }}>
                        <CharacterCard character={ch} onAddNote={addNote} />
                    </div>
                ))}
            </div>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 24 }}>
                <Pagination
                    count={totalPages}
                    page={page}
                    onChange={(_, value) => {
                        setPage(value);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    showFirstButton
                    showLastButton
                />
                <Typography variant="caption" color="text.secondary" style={{ marginTop: 8 }}>
                    Page {page} of {totalPages}
                </Typography>
            </div>
        </Container>
    );
};

export default CharacterGrid;
