import svgPaths from "./svg-ev930md5f8";
import imgImageJamilaCoSecurityServicesShieldLogo from "figma:asset/7f3903323aa5c33f1926c704449e10e613df3397.png";

function ImageJamilaCoSecurityServicesShieldLogo() {
  return (
    <div className="absolute h-[451.825px] left-[1074px] top-[215px] w-[448px]" data-name="Image (Jamila & Co. Security Services Shield Logo)">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={imgImageJamilaCoSecurityServicesShieldLogo} />
    </div>
  );
}

function Button() {
  return (
    <div className="absolute bg-[#d2a63c] box-border content-stretch flex gap-[8px] h-[78px] items-center left-[calc(50%-385px)] pl-[24px] pr-0 py-0 rounded-[2.68435e+07px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] top-[589px] translate-x-[-50%] w-[194px]" data-name="Button">
      <div className="flex flex-col font-['Arimo:Bold',sans-serif] font-bold h-[28px] justify-center leading-[0] relative shrink-0 text-[32px] text-black text-center w-[142px]">
        <p className="leading-[28px]">Join Us</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute bg-[#d2a63c] box-border content-stretch flex gap-[8px] h-[78px] items-center left-[calc(50%-88px)] pl-[24px] pr-0 py-0 rounded-[2.68435e+07px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] top-[589px] translate-x-[-50%] w-[282px]" data-name="Button">
      <div className="flex flex-col font-['Arimo:Bold',sans-serif] font-bold h-[28px] justify-center leading-[0] relative shrink-0 text-[32px] text-black text-center w-[228px]">
        <p className="leading-[28px]">Check Status</p>
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p275d2400} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p1db6d780} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text() {
  return (
    <div className="basis-0 grow h-[24px] min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24px] relative w-full">
        <p className="absolute font-['Arimo:Bold',sans-serif] font-bold leading-[24px] left-0 text-[16px] text-black text-nowrap top-[-2.2px] whitespace-pre">Home</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute bg-[#d2a63c] box-border content-stretch flex gap-[8px] h-[48px] items-center left-[49px] pl-[24px] pr-0 py-0 rounded-[2.68435e+07px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] top-[45px] w-[135.05px]" data-name="Button">
      <Icon />
      <Text />
    </div>
  );
}

export default function Group3PrototypeApplicationForm() {
  return (
    <div className="relative size-full" data-name="Group 3 - Prototype (Application Form)" style={{ backgroundImage: "linear-gradient(165.451deg, rgb(243, 243, 230) 8.0864%, rgb(238, 205, 92) 91.914%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <ImageJamilaCoSecurityServicesShieldLogo />
      <Button />
      <Button1 />
      <Button2 />
      <div className="absolute flex flex-col font-['Scada:Bold',sans-serif] h-[407px] justify-center leading-[95px] left-[570.5px] not-italic text-[0px] text-[96px] text-black text-center top-[410.5px] translate-x-[-50%] translate-y-[-50%] w-[939px]">
        <p className="mb-0 text-[#d2a63c]">Welcome to</p>
        <p className="mb-0">{`Jamila & Co. Security`}</p>
        <p className="font-['Scada:Bold_Italic',sans-serif] italic">Services, Inc.</p>
      </div>
    </div>
  );
}