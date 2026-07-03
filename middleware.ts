import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/login",
  },
});

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/assets/:path*",
    "/income/:path*",
    "/reports/:path*",
    "/users/:path*",
  ],
};
