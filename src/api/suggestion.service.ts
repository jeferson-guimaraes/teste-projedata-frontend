import type { ProductionResultDTO } from "../types/Production";
import { api } from "./api";

export function getSuggestions() {
	return api<ProductionResultDTO[]>('/production');
}