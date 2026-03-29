
import Link from "next/link";
import { Container } from "@/components/Container";

export function Navbar(){
  return (
    <header className="py-6">
      <Container>
        <div className="flex justify-between items-center">
          <Link href="/" className="text-sm font-medium text-slate-800">
            Ella Windsor
          </Link>
          <div className="flex gap-6 text-sm text-slate-500">
            <Link href="/about">About</Link>
            <Link href="/career">Career</Link>
            <Link href="/business">Business</Link>
            <Link href="/charity">Giving</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
      </Container>
    </header>
  )
}
