'use client'
import Link from "next/link";
import { useRef } from "react";

// export default function Header(options, pics)
export default function Header() {
    const clickPoint = useRef();
    const handleFocus = () => {
        clickPoint.current.style.display = "none";
    }
    const handleUnfocus = () => {
        clickPoint.current.style.display = "block";
    }
    return (
        <header className="flex px-2 text-xl sm:px-4 py-2.5 dark:bg-zinc-950">
            {/* Site name */}
            <div className="flex flex-wrap items-center justify-between mx-auto">
                <Link href="/" className="">Legshooter portal (WIP)</Link>
            </div>
            {/* nav */}
            <div className="container ">
                <ul className="flex flex-wrap items-center justify-center p-4 md:order-2 space-x-8 md:mt-0 md:text-lg md:font-medium">
                    <li><Link href="/">Home</Link></li>
                    <li><Link href="/notes">Dev_notes</Link></li>
                    <li><Link href="/links">Links</Link></li>
                    {/* search bar */}
                    <li className="items-center px-4 flex justify-center" >
                        <div className="relative mr-3">
                        <div className="absolute top-3 left-3 items-center" ref={clickPoint}>
                            <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"></path></svg>
                        </div>
                        <input
                            type="text"
                            className="block p-2 pl-10 w-70 text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:pl-3"
                            placeholder="Search Here..."
                            onFocus={handleFocus}
                            onBlur={handleUnfocus}
                        />
                        </div>
                    </li>
                </ul>
            </div>
        </header>
    )
}