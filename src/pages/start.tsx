import { useNavigate } from "react-router-dom";

import backgroundImage from "../assets/icons/circle.svg";
import ohaeng from "../assets/icons/ohaeg.svg";

export default function StartPage() {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate("/shooting");
  };

  return (
    <div className="relative flex flex-col bg-[#27292B] items-center justify-start w-screen h-screen">
      <img
        src={backgroundImage}
        alt="background"
        className="absolute -top-15 left-0 object-cover z-0 w-screen"
      />
      <div className="relative z-10 flex flex-col items-center justify-center mt-45">
        <div className="flex flex-col items-center justify-center gap-3">
          <p className="text-[24px] text-[#5A81FA] font-nanum-square-neo-700">
            사주 기반 장소 추천 서비스
          </p>
          <p className="text-[64px] text-[#5A81FA] font-nanum-square-neo-800">
            오늘의 터
          </p>
        </div>
        <img src={ohaeng} alt="ohaeng" className="mt-6" />
        <button
          onClick={handleStart}
          className="mt-29 flex justify-center items-center w-65 h-19 px-4.25 py-2.75 rounded-[60px] bg-[#5A81FA] text-[30px] text-white font-nanum-square-neo-800 shadow-[0_2px_20px_rgba(90,129,250,0.4)]"
        >
          시작하기
        </button>
      </div>
    </div>
  );
}
