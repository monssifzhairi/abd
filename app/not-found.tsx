import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="bg-[#080808]">
      <section className="container-shell flex min-h-[100svh] flex-col justify-center py-32">
        <p className="type-eyebrow mb-6 flex items-center gap-4">
          <span className="inline-block h-px w-8 bg-[#B58A55]" />
          404
        </p>
        <h1 className="type-display-page text-[#F2F0EB]">
          <span className="block">OFF THE</span>
          <span className="block text-[#B58A55]">PATH.</span>
        </h1>
        <p className="mt-8 max-w-md type-body-lg">
          The page you&apos;re looking for doesn&apos;t exist. Discipline means
          knowing where to go next.
        </p>
        <div className="mt-10">
          <Link href="/" className="btn-outline">
            <span>Back to home</span>
            <ArrowRight className="btn-arrow h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
