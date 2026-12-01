import Image from "next/image";

// Marcos para capturas REALES (a diferencia de SiteMock, que dibuja maquetas
// en código). Las imágenes viven en /public y Next las optimiza.

// Ventana de navegador. Las capturas de AgroNext miden 1024 × 640.
export function ScreenFrame({ src, alt, className = "", priority = false, sizes = "(min-width: 1024px) 60vw, 100vw" }) {
  return (
    <figure className={`overflow-hidden rounded-md border border-white/10 bg-[#1c1c1c] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] ${className}`}>
      <div aria-hidden className="flex h-7 items-center gap-1.5 px-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
      </div>
      <Image src={src} alt={alt} width={1024} height={640} sizes={sizes} priority={priority} className="block h-auto w-full" />
    </figure>
  );
}

// Celular. Las capturas de proyectos miden 780 × 1688 (390 × 844 a 2x).
export function PhoneFrame({ src, alt, className = "" }) {
  return (
    <figure className={`overflow-hidden rounded-[1.75rem] border-[7px] border-[#1c1c1c] bg-[#1c1c1c] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] ${className}`}>
      <Image src={src} alt={alt} width={780} height={1688} sizes="(min-width: 768px) 260px, 45vw" className="block h-auto w-full rounded-[1.2rem]" />
    </figure>
  );
}
