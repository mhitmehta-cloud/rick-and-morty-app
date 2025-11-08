import React, { useState } from "react";
import { type Character } from "../api/api";
import {
    Card,
    CardContent,
    Typography,
    CardActions,
    TextField,
    Button,
    Divider,
} from "@mui/material";

type Props = {
    character: Character;
    onAddNote: (id: number, text: string) => Promise<any>;
    notesLimit?: number;
};

const CharacterCard: React.FC<Props> = ({ character, onAddNote, notesLimit = 2 }) => {
    const [text, setText] = useState("");
    const [saving, setSaving] = useState(false);

    const notes = Array.isArray(character.notes) ? character.notes : [];

    const handleSave = async () => {
        if (!text.trim()) return;
        setSaving(true);
        try {
            await onAddNote(character.id, text.trim());
            setText("");
        } catch (e: any) {
            alert("Failed to save note");
        } finally {
            setSaving(false);
        }
    };

    return (
        <Card>
            {character.image && (
                <img
                    src={character.image}
                    alt={character.name}
                    style={{
                        width: "100%",
                        height: 160,
                        objectFit: "contain",
                        background: "#f5f5f5"
                    }}
                    loading="lazy"
                />)}

            <CardContent>
                <Typography variant="subtitle1">{character.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                    {character.species} • {character.status}
                </Typography>

                <Divider sx={{ my: 1 }} />

                {notes.length === 0 ? (
                    <Typography variant="caption" color="text.secondary">
                        No notes yet.
                    </Typography>
                ) : (
                    <>
                        {notes.slice(0, notesLimit).map((n) => (
                            <Typography key={n.id} variant="body2">
                                {n.comment}
                            </Typography>
                        ))}
                        {notes.length > notesLimit && (
                            <Typography variant="caption" color="text.secondary">
                                + {notes.length - notesLimit} more
                            </Typography>
                        )}
                    </>
                )}
            </CardContent>

            <CardActions>
                <TextField
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Add a note"
                    size="small"
                    fullWidth
                />
                <Button onClick={handleSave} disabled={saving || !text.trim()}>
                    Save
                </Button>
            </CardActions>
        </Card>
    );
};

export default CharacterCard;
