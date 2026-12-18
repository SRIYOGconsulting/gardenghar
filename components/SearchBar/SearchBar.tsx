import "./SearchBar.css";
import Image from "next/image";

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
    return (
        <>
            <div className="search">
                <Image
                    src="/svg/BlogPage-svg/search.svg"
                    alt="a search icon"
                    className="svg-img"
                    width={16}
                    height={16}
                />
                <input
                    type="search"
                    placeholder="Search..."
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    aria-label="Search posts"
                />
            </div>
        </>
    );
}
