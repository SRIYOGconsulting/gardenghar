import Image from "next/image";
import { thumbnailUrl, formatDuration } from "../../../data/learn";
import type { Video } from "../../../types/videoInterface";
import "./VideoCard.css";

interface VideoCardProps{
        video: Video;
        onPlay: (video: Video) => void;
    }

export default function VideoCard({ video, onPlay }: VideoCardProps) {
    return (
        <button
            type="button"
            className="video-card"
            onClick={() => onPlay(video)}
            aria-label={`Play video: ${video.title}`}
        >
            <span className="video-card__thumb">
                <Image
                    src={thumbnailUrl(video.id)}
                    alt=""
                    width="480"
                    height="360"
                    loading="lazy"
                    decoding="async"
                    unoptimized
                />
                <span className="video-card__play" aria-hidden="true">
                    <svg
                        viewBox="0 0 24 24"
                        width="22"
                        height="22"
                        fill="currentColor"
                    >
                        <path d="M8 5v14l11-7z" />
                    </svg>
                </span>
                <span className="video-card__duration">
                    {formatDuration(video.duration)}
                </span>
            </span>
            <span className="video-card__body">
                <span className="video-card__type">{video.type}</span>
                <span className="video-card__title">{video.title}</span>
            </span>
        </button>
    );
}
