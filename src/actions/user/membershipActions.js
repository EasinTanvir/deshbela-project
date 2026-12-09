"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/currentUser";
import { createMembership, getPlan } from "@/lib/membershipData";

export async function buyMembership(formData) {
  const user = await getCurrentUser();
  if (!user) return { status: "error", message: "Please log in to become a member.", redirectTo: "/login" };

  const planId = formData.get("planId");
  const plan = typeof planId === "string" ? await getPlan(planId) : null;
  if (!plan) return { status: "error", message: "This plan does not exist." };

  await createMembership(user.id, plan);
  revalidatePath("/account/membership");

  return {
    status: "success",
    message: `You are now a ${plan.name} member.`,
    redirectTo: `/membership/result?status=success&plan=${plan.id}`,
  };
}
