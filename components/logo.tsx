import Image from "next/image";
import { site } from "@/lib/site";

export function Logo({ tono = "ciruela", grande = false }: { tono?: "ciruela" | "dorado"; grande?: boolean }) {
  return (
    <span className={`flex items-center ${grande ? "gap-4" : "gap-2.5"}`}>
      <Image
        src={`/logo/marca-${tono}.svg`}
        alt=""
        width={178}
        height={250}
        loading={grande ? "lazy" : "eager"}
        className={grande ? "h-24 w-auto" : "h-12 w-auto lg:h-[58px]"}
      />
      <span>
        <Image
          src={`/logo/nombre-${tono}.svg`}
          alt={site.nombre}
          width={332}
          height={57}
          loading={grande ? "lazy" : "eager"}
          className={grande ? "h-[42px] w-auto" : "h-[27px] w-auto lg:h-8"}
        />
        <span className={`block leading-snug ${grande ? "text-[15px] text-white" : "text-xs text-borgona lg:text-[13px]"}`}>{site.profesion}</span>
      </span>
    </span>
  );
}
