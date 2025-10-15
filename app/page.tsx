import Image from 'next/image';
import { Form, Header } from '@/components';

export default function Home() {
  return (
    <div className="fixed w-screen h-screen overflow-hidden">
      <div
        className="
        absolute z-1 flex flex-col w-[360px] bg-white border gap-3 border-gray-200 rounded-xl
        px-[16px] py-[24px] left-1/2 -translate-x-1/2 top-[60px] 
        sm:p-[32px] sm:w-[440px] sm:-translate-x-0 sm:top-[120px] sm:left-[24px]
        lg:top-[120px] lg:left-[115px]
        xl:left-[150px]
      "
      >
        <Header />
        <Form />
      </div>
      <Image
        className="w-full rounded-3xl h-[60vh] scale-160 object-cover absolute top-[325px] left-0
        sm:w-[440px] sm:h-[680px] sm:top-[60px] sm:left-[170px] sm:scale-100
        lg:w-[635px] lg:left-[280px]
        xl:w-[910px] xl:left-[385px]
        "
        src="/bg-image.png"
        alt="House"
        width={900}
        height={680}
      />
    </div>
  );
}
