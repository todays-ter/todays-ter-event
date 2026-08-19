import { useLocation, useNavigate } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react"; // npm install qrcode.react 설치 필요
import ohaeng from "../assets/icons/ohaeg2.svg";

export default function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // ShootingPage에서 넘겨받은 이미지 URL
  const imageUrl = location.state?.url;

  if (!imageUrl) {
    return (
      <div className="relativ bg-[url('/src/assets/icons/bg.svg')] bg-cover w-screen h-screen flex flex-col items-center justify-center">
        <p>이미지가 존재하지 않습니다.</p>
        <button
          onClick={() => navigate("/")}
          className="mt-4 text-blue-500 underline"
        >
          처음으로
        </button>
      </div>
    );
  }

  return (
    <div className="relative bg-[url('/src/assets/icons/bg.svg')] bg-cover w-screen h-screen flex flex-col items-center justify-center gap-9.75">
      <img
        src={ohaeng}
        alt="ohaeng
        "
        className="absolute top-24.5 left-0 object-cover z-0 w-screen"
      />
      <div className="relative z-10 flex flex-col items-center justify-center w-screen">
        <div className="flex items-center gap-21.5">
          {/* 최종 사진 미리보기 */}

          <img src={imageUrl} alt="Result" className="w-160.75" />

          {/* QR 코드 영역 */}
          <div className="flex flex-col items-center justify-center ">
            <p className="mb-4 text-[#5A81FA] font-nanum-square-neo-800 text-[20px] text-center">
              QR 코드를 스캔하여
              <br />
              폰에 저장하세요!
            </p>
            <div className="bg-white p-5 rounded-[10px] shadow-inner border-2 border-[#5A81FA]">
              <QRCodeSVG value={imageUrl} size={180} />
            </div>
          </div>
        </div>

        <button
          onClick={() => navigate("/")}
          className="mt-10 flex justify-center items-center w-65 h-19 px-4.25 py-2.75 rounded-[60px] bg-[#5A81FA] text-[30px] text-white font-nanum-square-neo-800 shadow-[0_2px_20px_rgba(90,129,250,0.4)]"
        >
          홈으로
        </button>
      </div>
    </div>
  );
}
