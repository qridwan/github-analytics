import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    username?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string;
    refreshToken?: string;
    username?: string;
  }
}
