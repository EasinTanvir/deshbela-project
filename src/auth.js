import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { findUserByEmail } from "@/lib/authData";
import { verifyPassword } from "@/lib/passwords";

const SESSION_DAYS = 7;

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt", maxAge: SESSION_DAYS * 24 * 60 * 60 },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      async authorize(credentials) {
        const email = typeof credentials?.email === "string" ? credentials.email.trim() : "";
        const password = typeof credentials?.password === "string" ? credentials.password : "";
        if (email === "" || password === "") return null;

        const user = await findUserByEmail(email);
        if (!user || user.status !== "ACTIVE") return null;
        if (!verifyPassword(password, user.passwordHash)) return null;

        return { id: user.id, name: user.name, email: user.email, roleId: user.roleId };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.roleId = user.roleId;
      }
      return token;
    },
    session({ session, token }) {
      session.user.id = token.id;
      session.user.roleId = token.roleId;
      return session;
    },
  },
});
