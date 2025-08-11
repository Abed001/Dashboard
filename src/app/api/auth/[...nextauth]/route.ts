//export { GET, POST } from "../[...nextauth]/auth";

import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.AUTH_GOOGLE_ID!,
      clientSecret: process.env.AUTH_GOOGLE_SECRET!,
    }),
  ],
  // Optional: add callbacks, pages, or session logic here
});

export { handler as GET, handler as POST };
