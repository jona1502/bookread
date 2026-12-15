import Link from "next/link";

export default function BookNotFound() {
  return (
    <main className="mx-auto w-full max-w-md flex-1 px-5 py-20 text-center">
      <h1 className="font-display text-3xl font-semibold">
        Buch nicht gefunden / Book not found
      </h1>
      <p className="mt-4">
        <Link
          href="/de/bibliothek"
          className="font-medium text-forest underline-offset-4 hover:underline"
        >
          Meine Bibliothek
        </Link>
        {" · "}
        <Link
          href="/en/bibliothek"
          className="font-medium text-forest underline-offset-4 hover:underline"
        >
          My library
        </Link>
      </p>
    </main>
  );
}
