import React, { useEffect, useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    CircularProgress,
    Alert,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Box,
    Chip
} from '@mui/material';
import { fetchAllLocations, summarizeLocation, type Location } from '../api/api';

interface LocationModalProps {
    open: boolean;
    onClose: () => void;
}

interface Score {
    semantic_similarity: number;   
    factual_coverage: number;   
    aggregate_score: number;  
    reference_text?: string;
}

const LocationModal: React.FC<LocationModalProps> = ({ open, onClose }) => {
    const [loading, setLoading] = useState(false);
    const [locations, setLocations] = useState<Location[]>([]);
    const [error, setError] = useState<string | null>(null);

    const [selectedId, setSelectedId] = useState<number | ''>('');
    const [submitting, setSubmitting] = useState(false);
    const [summary, setSummary] = useState<string | null>(null);
    const [scores, setScores] = useState<Score | null>(null);
    const [submitError, setSubmitError] = useState<string | null>(null);

    useEffect(() => {
        if (!open) return;

        setLoading(true);
        setError(null);
        setSummary(null);
        setSubmitError(null);
        setScores(null);
        setSelectedId('');

        fetchAllLocations()
            .then((data) => setLocations(data))
            .catch((err) => setError(err.message || 'Failed to fetch locations'))
            .finally(() => setLoading(false));
    }, [open]);

    const toPct = (v: number) => {
        if (typeof v !== 'number' || Number.isNaN(v)) return '--';
        return `${(v * 100).toFixed(1)}%`;
    };

    function qualityLabel(scoreNum: number) {
        if (scoreNum >= 0.85) return { text: 'Excellent', color: 'success' as const };
        if (scoreNum >= 0.6) return { text: 'Fair', color: 'warning' as const };
        return { text: 'Poor', color: 'error' as const };
    }

    const handleSummarize = async () => {
        if (!selectedId) return;
        setSubmitting(true);
        setSubmitError(null);
        setSummary(null);
        setScores(null);

        try {
            const res = await summarizeLocation(Number(selectedId));
            // res should be { summary: string, scores: { semantic_similarity, factual_coverage, aggregate_score, reference_text } }
            setSummary(res.summary);
            setScores(res.scores ?? null);
        } catch (err: any) {
            setSubmitError(err.message || 'Failed to summarize');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Summarize Location</DialogTitle>

            <DialogContent>
                {loading ? (
                    <CircularProgress size={24} />
                ) : error ? (
                    <Alert severity="error">{error}</Alert>
                ) : (
                    <>
                        <FormControl fullWidth>
                            <InputLabel>Select location</InputLabel>
                            <Select
                                value={selectedId}
                                label="Select location"
                                onChange={(e) => {
                                    setSelectedId(e.target.value as number);
                                    setSummary(null);
                                    setSubmitError(null);
                                    setScores(null);
                                }}
                            >
                                <MenuItem value="">
                                    <em>None</em>
                                </MenuItem>
                                {locations.map((loc) => (
                                    <MenuItem key={loc.id} value={loc.id}>
                                        {loc.name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>

                        <Button
                            variant="contained"
                            onClick={handleSummarize}
                            disabled={!selectedId || submitting}
                            style={{ marginTop: 12 }}
                        >
                            {submitting ? 'Summarizing...' : 'Summarize'}
                        </Button>

                        {submitError && <Alert severity="error" style={{ marginTop: 12 }}>{submitError}</Alert>}

                        {scores && (
                            <Box mt={2} mb={1} display="flex" alignItems="center" gap={2} flexWrap="wrap">
                                <Box>
                                    <Typography variant="subtitle2">Semantic similarity</Typography>
                                    <Typography variant="h6">{toPct(scores.semantic_similarity)}</Typography>
                                </Box>
                                <Box>
                                    <Typography variant="subtitle2">Factual coverage</Typography>
                                    <Typography variant="h6">{toPct(scores.factual_coverage)}</Typography>
                                </Box>
                                <Box>
                                    <Typography variant="subtitle2">Aggregate</Typography>
                                    <Typography variant="h6">{toPct(scores.aggregate_score)}</Typography>
                                </Box>

                                <Box ml="auto">
                                    <Chip
                                        label={qualityLabel(scores.aggregate_score).text}
                                        color={qualityLabel(scores.aggregate_score).color}
                                        variant="outlined"
                                    />
                                </Box>
                            </Box>
                        )}

                        {scores?.reference_text && (
                            <Box mt={1} mb={1} p={1} sx={{ backgroundColor: '#fff9f0', borderRadius: 1, border: '1px dashed #f0cfa8' }}>
                                <Typography variant="caption" color="textSecondary">Reference</Typography>
                                <Typography variant="body2">{scores.reference_text}</Typography>
                            </Box>
                        )}

                        {summary && (
                            <Typography style={{ marginTop: 10, whiteSpace: 'pre-line' }}>
                                {summary}
                            </Typography>
                        )}
                    </>
                )}
            </DialogContent>

            <DialogActions>
                <Button onClick={onClose} disabled={submitting}>
                    Close
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default LocationModal;
