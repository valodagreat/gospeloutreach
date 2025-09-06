import Image from "next/image";
import GeneralLayout from "./Layouts/GeneralLayout";
import HomePage from "./Components/Home/HomePage";

export default function Home() {
  return (
    <GeneralLayout>
      <HomePage />
    </GeneralLayout>
  );
}
