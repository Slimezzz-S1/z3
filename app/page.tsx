import prisma from "@/_lib/prisma"
import { requireProfile } from "@/_lib/auth"
import { connection } from "next/server"

export default async function Home({
  searchParams
} : {
  searchParams? : { [keys : string] : string | string[] | undefined}
}) {
  await connection()
  await requireProfile()
  const users = await prisma.user.findMany()

  return (
    <section className="p-8">
      <h1 className="text-2xl">
        Welcome to Z3!
      </h1>

      <div>
        <p>
          Users : 
        </p>

        <ol className="list-decimal mx-[1em]">
          {users.length !== 0 ? users.map((user) => (
            <li key={user.id}>
              {user.username} {user.username ?? ""}
            </li>
          )) : "no users"}
        </ol>
      </div>
    </section>
  )
}