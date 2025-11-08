import axios from 'axios';


export interface Note {
    id: number;
    character_id: number;
    comment: string;
    created_at: string;
}


export interface Character {
    id: number;
    name: string;
    status?: string;
    species?: string;
    image?: string;
    url?: string;
    notes?: Note[];
}

export interface Location {
  id: number;
  name: string;
  type?: string;
  dimension?: string;
}

export interface SummaryScores {
  semantic_similarity: number;
  factual_coverage: number;
  aggregate_score: number;
  reference_text?: string;
}

export interface SummaryResponse {
  summary: string;
  scores: SummaryScores;
}

export interface SearchResult {
  id: number;
  name: string;
  status?: string;
  species?: string;
  image?: string;
  url?: string;
  score?: number;
}

const api = axios.create({
    baseURL: '/api',
    timeout: 10000,
});


export async function fetchAllCharacters(): Promise<Character[]> {
    const res = await api.get<Character[]>('/characters');
    return res.data;
}


export async function postCharacterNote(characterId: number, comment: string): Promise<Note> {
    const res = await api.post(`/characters/${characterId}/notes`, { comment });
    return res.data as Note;
}

export async function fetchAllLocations(): Promise<Location[]> {
  const res = await api.get<Location[]>('/locations');
  return res.data;
}

export async function summarizeLocation(locationId: number): Promise<SummaryResponse> {
  const res = await api.post<SummaryResponse>(
    `/locations/${locationId}/summarize`,
    { location_id: locationId }
  );
  return res.data;
}

export async function searchByEmbedding(
  q: string,
  topK = 5
): Promise<SearchResult[]> {
  const params: Record<string, any> = { q, top_k: topK };
  const res = await api.get<{ query: string; results: SearchResult[]; method: string }>(
    "/search_embed",
    { params }
  );
  return res.data.results || [];
}


export default api;