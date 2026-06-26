import { Button, Heading } from "@modules/common/components/ui";
import LocalizedClientLink from "@modules/common/components/localized-client-link";

const Hero = () => {
  return (
    <div className="h-[75vh] w-full border-b border-ui-border-base relative bg-ui-bg-base">
      <div className="absolute inset-0 z-10 flex flex-col justify-center items-center text-center small:p-32 gap-8">
        <span className="flex flex-col gap-3">
          <Heading
            level="h1"
            className="text-5xl md:text-7xl leading-none text-ui-fg-base font-semibold tracking-tight uppercase"
          >
            DETODOUNPOCO
          </Heading>
          <Heading
            level="h2"
            className="text-lg md:text-2xl leading-relaxed text-ui-fg-subtle font-normal tracking-wide"
          >
            Nueva colección · Piezas únicas
          </Heading>
        </span>
        <LocalizedClientLink href="/store">
          <Button
            variant="primary"
            className="rounded-none px-10 py-3 uppercase tracking-widest"
          >
            Ver tienda
          </Button>
        </LocalizedClientLink>
      </div>
    </div>
  );
};

export default Hero;
