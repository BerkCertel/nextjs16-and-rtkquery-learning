import Link from "next/link";

function HomePage() {
  return (
    <div className="flex flex-col gap-2">
      <Link href="/variant/1">Variant 1 Prefetching </Link>
      <Link href="/variant/2">Variant 2 Prefetching</Link>
    </div>
  );
}

export default HomePage;
