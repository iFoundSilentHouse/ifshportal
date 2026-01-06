import { DiGithubBadge } from "react-icons/di";
import { GrMail } from "react-icons/gr";
import { RiNextjsFill } from "react-icons/ri";
import HorrorLink from '@/components/horrorlink';
//import dotenv from 'dotenv';

export default function Footer() {
    const siteurl: string = process.env.SITE_URL!;
    const githuburl: string = process.env.GH_URL!;
    const email: string = process.env.EMAIL!;
    return (
        <footer className="px-2 sm:px-4 py-2.5 dark:bg-gray-900 w-full flex-shrink-0 mt-auto">
            <div className="flex flex-wrap items-center justify-center mx-auto text-lg">
                <HorrorLink href={siteurl}>
                    <span className="flex md:order-2 px-2 text-xl sm:px-4 py-2.5 dark:bg-zinc-950">iFoundSilentHouse personal website and dev blog. 2026</span>
                </HorrorLink>
                <ul className="flex frex-wrap items-center sm:px-4">
                    More:
                    {/* a tag used because Link has no props for opening in new browser tab */}
                    <HorrorLink newtab href={githuburl}><DiGithubBadge className="text-black text-5xl"></DiGithubBadge></HorrorLink>
                    <HorrorLink newtab href={`mailto:${email}`}><GrMail className=" text-black text-4xl"></GrMail></HorrorLink>
                </ul>
                <ul className="flex frex-wrap items-center sm:px-4">
                    Built on:
                    <HorrorLink newtab href="https://nextjs.org/"><RiNextjsFill className="text-5xl"></RiNextjsFill></HorrorLink>
                </ul>
            </div>
        </footer>
    )
}