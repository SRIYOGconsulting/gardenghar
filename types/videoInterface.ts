export interface Video {
    sn: string;
    title: string;
    type: string;
    id: string;
    duration: string;
    start: number;
}

export type VideoRow = [string, string, string, string, string, number?];