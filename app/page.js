import { greet } from "../lib/greet";

export default function Home() {
  return <main>{greet("Signify")}</main>;
}
