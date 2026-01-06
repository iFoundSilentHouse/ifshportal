'use client'
import HorrorLink from '@/components/horrorlink';
// import { useRef } from "react";

// export default function Header(options, pics)
export default function Header() {
    // const clickPoint = useRef<HTMLDivElement>(null);

    // const handleFocus = () => {
    //     if (clickPoint.current) {
    //         clickPoint.current.style.display = "none";
    //     }
    // };

    // const handleUnfocus = () => {
    //     if (clickPoint.current) {
    //         clickPoint.current.style.display = "flex"; // Matches your "items-center" flex layout
    //     }
    // };

    return (
        <header className="flex px-2 text-xl sm:px-4 py-2.5 dark:bg-zinc-950">
            {/* Site name */}
            <div className="flex flex-wrap items-center justify-between mx-auto">
                <HorrorLink className="block py-3 px-2" href="/">iFoundSilentHouse portal (WIP)</HorrorLink>
            </div>

            {/* Nav */}
            <nav className="container">
                <ul className="flex flex-wrap items-center justify-center md:order-2 md:mt-0 md:text-lg md:font-medium">  {/* Замени space-x-8 на gap-8, чтобы отступы не влияли на клик */}
                    <HorrorLink href="/" className="block py-3 px-2">Home</HorrorLink>  {/* py-3 px-6 — минимум 48px высоты для touch */}
                    <HorrorLink href="/notes" className="block py-3 px-2">Dev_notes</HorrorLink>
                    <HorrorLink href="/links" className="block py-3 px-2">Links</HorrorLink>
                    <HorrorLink href="/threed" className="block py-3 px-2">3D</HorrorLink>

                    {/* Search bar */}
                    {/* <li className="flex items-center px-4 justify-center">
                        <div className="relative mr-3">
                            <div
                                className="absolute top-3 left-3 flex items-center"
                                ref={clickPoint}
                            >
                                <svg
                                    className="w-5 h-5 text-gray-500"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </div>

                            <input
                                type="text"
                                className="block p-2 pl-10 w-70 text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:pl-3 transition-all"
                                placeholder="Search Here..."
                                onFocus={handleFocus}
                                onBlur={handleUnfocus}
                            />
                        </div>
                    </li> */}
                </ul>
            </nav>
        </header>
    );
}