export interface Torrent {
    id: string;
    done: string;
    have: string;
    eta: string;
    up: string;
    down: string;
    ratio: string;
    status: string;
    name: string;
}

export interface TorrentSearch {
    name: string;
    magnet: string;
    seeders: string;
    leechers: string;
    size: string;
    date: string;
    files: string;
}

export interface ImdbTorrentSearch {
    d: {
        i: {
            height: number;
            imageUrl: string;
            width: number;
        },
        id: string;
        l: string;
        q: string;
        qid: string;
        y: number;
        s: string;
    }[]
}