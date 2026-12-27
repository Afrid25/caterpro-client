import Image from "next/image";
import buffetTable from "../../../../public/images/buffet-table.jpg";

export default function AuthLayout({ children }) {
  return (
    <div className="page-x grid gap-10 py-10 md:py-14 lg:grid-cols-2 lg:items-stretch lg:gap-16">
      <div className="flex flex-col justify-center">{children}</div>
      <div className="relative hidden min-h-140 overflow-hidden rounded-xl lg:block">
        <Image
          src={buffetTable}
          alt="Buffet table ready for guests"
          fill
          sizes="(min-width: 1200px) 536px, 50vw"
          placeholder="blur"
          className="object-cover"
        />
      </div>
    </div>
  );
}
