import Image from "next/image";
import type {FC} from "react";
import Comila from "../icons/comila";

// Components
import Dots from "../icons/dots";
import HeroFigure from "../icons/hero-figure";

const advice = {
  phrase: "Hard work beats talent when talent doesn’t work hard.",
  author: "Tim Notke",
};

const Phrase: FC<Readonly<{children: React.ReactNode}>> = ({children}) => {
  return (
    <div className="flex flex-row items-center border border-solid border-gray py-1.5 pl-2 pr-18 mr-7">
      <span className="h-4 w-4 bg-primary block mr-3" />
      <p className="text-sm text-gray font-mono">{children}</p>
    </div>
  );
};

const Quote: FC<Readonly<{children: React.ReactNode; author: string}>> = ({
  children,
  author,
}) => {
  return (
    <div className="w-fit flex flex-col items-end">
      <blockquote className="font-bold text-xl text-white border-solid border-gray p-8 border w-fit relative">
        <Comila className="absolute -top-3 left-2 text-gray-400" />
        <Comila className="absolute left-[99%] top-[88%] -translate-x-full text-gray-400" />
        {children}
      </blockquote>
      <footer>
        <p className="text-white text-xl font-mono font-light border border-solid border-gray border-t-0 p-4">
          {" "}
          - {author}
        </p>
      </footer>
    </div>
  );
};

export default function Hero() {
  return (
    <section className="mt-18">
      <div className="grid grid-cols-2">
        <div className="space-y-4">
          <h1 className="text-3xl font-semibold text-left">
            Hi, my name is{" "}
            <span className="text-primary">Baldassare Pugliese</span>, I’m a{" "}
            <span className="text-primary">Full Stack Developer</span> currently
            based in Spain.
          </h1>
          <div className="flex flex-col text-gray gap-2.5 text-sm">
            <p>
              I’m passionate about building smooth and scalable web experiences.
              I work with React, Next.js, and TypeScript, creating clean, fast
              solutions focused on user experience.
            </p>
            <p>
              Outside of coding, I’m interested in finance, chess, and fitness,
              as they help me maintain a strategic mindset and a disciplined
              routine
            </p>
          </div>
          <div>
            <button
              type="button"
              className="border-primary bg-transparent border-solid px-2.5 py-1.5 border text-sm font-mono"
            >
              Contact Me
            </button>
          </div>
        </div>
        <div className="relative">
          <HeroFigure className="absolute left-10/12 top-0 -translate-x-full text-gray-200 z-10" />
          <Dots className="absolute top-9/12 left-10/12 -translate-x-1/2 -translate-y-1/2 text-gray-200 z-10" />
          <Image
            src="/avatar.webp"
            alt="Hero Figure"
            width={350}
            height={350}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full z-50"
          />
          <Dots
            width={84}
            height={84}
            className="text-gray-500 absolute left-2/12 top-4/12"
          />
        </div>
      </div>
      <div className="mt-8 flex justify-end">
        <Phrase>
          Currently working on becoming{" "}
          <span className="text-white font-bold">better</span>
        </Phrase>
      </div>
      <div className="mt-18 flex justify-center">
        <Quote author={advice.author}>{advice.phrase}</Quote>
      </div>
    </section>
  );
}
