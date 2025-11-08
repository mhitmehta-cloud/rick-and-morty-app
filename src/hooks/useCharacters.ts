import { useEffect, useState, useCallback } from 'react';
import { fetchAllCharacters, postCharacterNote, type Character, type Note } from '../api/api';


export const useCharacters = () => {
    const [characters, setCharacters] = useState<Character[] | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);


    const load = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchAllCharacters();
            setCharacters(data);
        } catch (e: any) {
            setError(e?.message || 'Failed to load characters');
        } finally {
            setLoading(false);
        }
    }, []);


    useEffect(() => {
        load();
    }, [load]);


    const addNote = useCallback(async (characterId: number, comment: string) => {
        const created = new Date().toISOString();
        const temp: Note = { id: -Date.now(), character_id: characterId, comment, created_at: created };
        setCharacters((prev) =>
            prev ?
                prev.map(
                    c => c.id === characterId ?
                        { ...c, notes: [temp, ...(c.notes || [])] } : c) :
                prev
        );
        const saved = await postCharacterNote(characterId, comment);
        setCharacters((prev) => prev ?
            prev
                .map(c => c.id === characterId ?
                    {
                        ...c, notes: [saved, ...(c.notes || [])
                            .filter(n => n.id !== temp.id)]
                    } : c) :
            prev
        );
        return saved;
    }, []);


    return { characters, loading, error, reload: load, addNote };
};