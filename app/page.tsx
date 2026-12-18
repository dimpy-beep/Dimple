import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import { Tools, Skills, Beyond, Connect, Footer } from "@/components/Sections";

export default function Home() {
  return (<><Nav /><main><Hero /><Projects /><Process /><Tools /><Skills /><Beyond /><Connect /></main><Footer /></>);
}
