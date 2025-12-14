import Link from "next/link";
import { DiGithubBadge } from "react-icons/di";
import { MdAlternateEmail } from "react-icons/md";
import { RiNextjsFill } from "react-icons/ri";

require('dotenv').config();

export default function Footer() {
    const siteurl: string = process.env.SITE_URL!;
    const githuburl: string = process.env.GH_URL!;
    const email: string = process.env.EMAIL!;
    return (
        <footer className="mt-auto px-2 sm:px-4 py-2.5 dark:bg-gray-900 w-full">
            <div className="flex flex-wrap items-center justify-center mx-auto text-lg">
                <Link href={siteurl}>
                    <span className="flex md:order-2 px-2 text-xl sm:px-4 py-2.5 dark:bg-zinc-950">Legshooter personal website and dev blog. 2025</span>
                </Link>
                <ul className="flex frex-wrap items-center sm:px-4">
                    More:
                    {/* a tag used because Link has no props for opening in new browser tab */}
                    <li><a href={githuburl} target="_blank" rel="noopener noreferrer"><DiGithubBadge className="text-black text-5xl"></DiGithubBadge></a></li>
                    <li><a href={email} target="_blank" rel="noopener noreferrer"><MdAlternateEmail className="text-blue-700 text-5xl"></MdAlternateEmail></a></li>
                </ul>
                <ul className="flex frex-wrap items-center sm:px-4">
                    Built on:
                    <li><a href="https://nextjs.org/" target="_blank" rel="noopener noreferrer"><RiNextjsFill className="text-5xl"></RiNextjsFill></a></li>
                    <li><a href="" target="_blank" rel="noopener noreferrer"></a></li>
                </ul>
            </div>
        </footer>
    )
}