// Var olmayan sayfa ve etkinliklerde gösterilir.
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <>
      <h1>Aradığınız sayfa bulunamadı</h1>
      <p>
        <Link href="/">Etkinlik listesine dönün</Link>
      </p>
    </>
  );
}
