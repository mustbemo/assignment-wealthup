import Image from "next/image";
import logo from "../../public/logo.png";

export function Header() {
  return (
    <header className="flex justify-center py-2 md:pb-6">
      <Image src={logo} alt="WealthUp Logo" className="w-30 h-10" />
    </header>
  );
}
