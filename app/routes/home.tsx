import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import  SignIn from "./signin";
import SignUp from "./signup";
import { authClient } from "~/lib/auth-client";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const { data, isPending, error } = authClient.useSession()
  
  if (isPending) {
    return <div>Loading...</div>
  }
  
  if (error) {
    return <div>Error: {String(error)}</div>
  }
  
  if (data?.user?.email) {
    return <div>Hello, {String(data.user.email)}!</div>
  } else {
    return <div>
      <SignIn />
      <SignUp />
    </div>
  }
}
 