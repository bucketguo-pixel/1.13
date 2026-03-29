
"use client";
import Image from "next/image";
import { Container } from "@/components/Container";
import { profile } from "@/src/data/profile";

export function Hero() {
  return (
    <section className="relative py-24 bg-[#f8f6f2]">
      <Container>
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-16 items-start">

          {/* text */}
          <div className="max-w-xl">
            <h1 className="font-serif text-5xl leading-tight text-slate-900 sm:text-6xl">
              A quieter way<br/>to think about<br/>wealth and life.
            </h1>

            <p className="mt-6 text-lg text-slate-600">
              {profile.person.name} works across finance, business, and real-world
              experience, building a perspective shaped by structure rather than noise.
            </p>

            <div className="mt-10 space-y-3 text-sm text-slate-500">
              {profile.person.success.slice(0,2).map((t)=>(
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>

          {/* image + floating video */}
          <div className="relative">
            <div className="overflow-hidden rounded-[30px] shadow-[0_30px_80px_rgba(0,0,0,0.08)]">
              <Image
                src="/images/home-photo.jpg"
                alt="portrait"
                width={1000}
                height={1200}
                className="w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-10 -left-10 w-[220px] h-[280px] rounded-[20px] overflow-hidden shadow-lg border bg-white">
              <video autoPlay loop muted playsInline className="w-full h-full object-cover">
                <source src="/videos/hero.mp4" type="video/mp4" />
              </video>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}
