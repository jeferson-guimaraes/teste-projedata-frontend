import type { Production } from "../types/Production";
import { api } from "./api";

export function getSuggestions() {
	return api<Production[]>('/production');
}