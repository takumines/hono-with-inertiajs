import { Link } from "@inertiajs/react";
import type { PropsWithChildren } from "react";

export const Layout = ({ children }: PropsWithChildren) => {
  return (
    <div>
      <header className="bg-blue-500 text-white p-4">
        <nav className="container mx-auto">
          <Link href="/">Home</Link>
          {' | '}
          <Link href="/posts">Posts</Link>
        </nav>
      </header>
      <main>{children}</main>
    </div>
  )
}

