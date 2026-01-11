import Image from 'next/image';

import FirstLevelText from '@/components/firstleveltext';
import HorrorLink from '@/components/horrorlink';
import RemoteSvg from '@/components/remotesvg';
import tailwindObjectWrapper from '@/lib/utils/tailwindobjectwrapper'
const githuburl: string = process.env.GH_URL!;
const email: string = process.env.EMAIL!;

// pics
import void_bg from "@/assets/images/void_bg.png"
import void_fg from "@/assets/images/void_fg.png"

export default function About() {
  return (
    <FirstLevelText>
      <h1 className="text-4xl font-bold text-gray-900 mb-4"><strong>About</strong></h1>
      <p>Hi, I’m <HorrorLink blue href='https://www.google.com/search?channel=entpr&q=%40iFoundSilentHouse'>@iFoundSilentHouse</HorrorLink>. I’m a web programmer and embedded engineer. Actually just starting my way with embedded projects so you can claim I’m an amature in this.</p>

      <ul className="grid gap-2">It’s my personal web lab and blog. Now all you can see here is:
        <li>Homepage - this about page</li>
        <li>Notes - my gibberish aggregated from db</li>
        <li>Links - web2-style link list of entertaining websites</li>
        <li>3D - spinning cube on three.js framework</li>
      </ul>
      <p>See my <HorrorLink blue href={githuburl}>github</HorrorLink> now there mostly scripts and code of this website but I’m planning to create and post more for open-source.</p>

      <h2 className="text-2xl font-bold text-gray-900 mb-4">Favourite programming languages</h2>
      <table className="skill-table">
        <tbody>
          <tr>
            <td><div className="flex justify-center"><Image src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" alt="JavaScript pic" width="80" height="80"/></div></td>
            <td><div className="flex justify-center"><Image src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" alt="TypeScript pic" width="80" height="80"/></div></td>
            <td><div className="flex justify-center"><Image src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" alt="C++ pic" width="80" height="80"/></div></td>
            <td><div className="flex justify-center"><Image src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg" alt="C pic" width="80" height="80"/></div></td>
          </tr> 
          <tr>
            <td className="text-center">JavaScript</td>
            <td className="text-center">TypeScript</td>
            <td className="text-center">C++</td>
            <td className="text-center">C</td>
          </tr>
        </tbody>
      </table>
            
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Void linux</h2>
      <div className="relative m-4">
        <Image className= {tailwindObjectWrapper({
            animation: "transition-transform duration-500 hover:rotate-[360deg]", 
            other: "relative"
          })}
          alt="void logo" 
          src={void_bg} />
        <Image className="absolute top-1/2 -m-4" alt="void logo" src={void_fg}  />
      </div>
      <p>As you can see there I contributed to <HorrorLink blue href="https://voidlinux.org/">void linux</HorrorLink> packages a little. I use void as daily driver cause I like their philosophy of stable rolling-release updates and that void took the best from BSD and GNU—Linux world. It’d be nice if it gets some more recognition so go check it out please.</p>
      
      <ul className="mt-4 grid gap-2">Lately I found new hobby - solving coding problems on sites that externally save my progress. You can track my hillariously poor achievements on:
        <HorrorLink href="https://www.codewars.com/users/iFoundSilentHouse/"><RemoteSvg src="https://www.codewars.com/users/iFoundSilentHouse/badges/small" alt="Codewars Profile" width={300} height={20} /></HorrorLink>
        <HorrorLink href="https://leetcode.com/u/HHrBDP0xE2/"><Image src="https://img.shields.io/badge/LeetCode-000000?style=for-the-badge&logo=LeetCode&logoColor=#d16c06" alt="Leetcode Profile" width={111} height={28} /></HorrorLink>
      </ul>
      
      <p>Interests: coding, problem-solving, linux, internet communication technologies, electronics, RF tech, aerospace engineering (application of embedded electronics in it), demoscene, tracker music production, sound processing DAW plugins, guitar, piano.</p>
      
      <p>Guest book is not implemented on this site yet, so you can say hi to me on <HorrorLink blue href="https://t.me/iFoundSilentHouse">Telegram</HorrorLink> or send me an <HorrorLink blue href={`mailto:${email}`}>e-letter</HorrorLink></p>

      <p className="mt-4">Initially this website was intended to represent my idea of nested text design in my notes. So stay tuned and you’ll see what I mean later. It’s the main WIP</p>
    </FirstLevelText>
  );
}