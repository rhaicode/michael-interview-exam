import Image from 'next/image';

export const Header = () => {
  return (
    <div className="flex flex-col gap-3">
      <Image src="/logo.svg" alt="Logo" width={180} height={30} />
      <div className="flex flex-col gap-[12px]">
        <h2 className=" font-bold text-[20px] text-foreground">Find places to stay anywhere</h2>
        <p className="text-secondary text-[16px]">
          Discover entire homes and rooms perfect for any trip or special occasion
        </p>
      </div>
    </div>
  );
};
