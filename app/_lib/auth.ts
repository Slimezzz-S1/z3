import "server-only"
import { redirect } from "next/navigation"
import { createClient } from "@/_lib/supabase/server"
import prisma from "@/_lib/prisma"

export async function requireProfile() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const profile = await prisma.user.findUnique({ where: { id: user.id } })
  if (!profile) redirect("/create-account")

  return { user, profile }
}