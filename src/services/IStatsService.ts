import { Stats } from "../models/Stats";

export interface IStatsService {
    getStats(year: number, signal?: AbortSignal): Promise<Stats>;
}