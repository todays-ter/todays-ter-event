import { useNavigate } from "react-router-dom";
import Webcam from "react-webcam";
import { useRef, useCallback } from "react";

import ohaeng from "../assets/icons/ohaeg2.svg";
import camera from "../assets/icons/camera.svg";

export default function ShootingPage() {
  const videoConstraints = {
    width: 619,
    height: 443,
    facingMode: "user",
  };

  const navigate = useNavigate();
  const webcamRef = useRef<Webcam | null>(null);

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (!imageSrc) return;

    // 1. 이미지 객체 생성
    const img = new Image();
    img.src = imageSrc;

    img.onload = () => {
      const canvas = document.createElement("canvas");

      // 2. 내가 원하는 최종 결과물 사이즈 설정 (예: 800x600)
      const targetWidth = 619;
      const targetHeight = 443;
      canvas.width = targetWidth;
      canvas.height = targetHeight;

      const ctx = canvas.getContext("2d");
      if (ctx) {
        // 3. 제단(Crop) 로직
        // drawImage(image, sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight)
        // 원본 이미지의 중앙을 기준으로 자르는 예시입니다.
        const sourceWidth = img.width;
        const sourceHeight = img.height;

        // 중앙 정렬 계산
        const ratio = Math.max(
          targetWidth / sourceWidth,
          targetHeight / sourceHeight,
        );
        const newWidth = sourceWidth * ratio;
        const newHeight = sourceHeight * ratio;
        const x = (targetWidth - newWidth) / 2;
        const y = (targetHeight - newHeight) / 2;

        ctx.drawImage(img, x, y, newWidth, newHeight);

        // 4. 가공된 이미지를 넘기기
        const croppedImage = canvas.toDataURL("image/png");
        navigate("/deco", { state: { img: croppedImage } });
      }
    };
  }, [navigate]);
  return (
    <div className="flex flex-col items-center justify-start bg-[url('/src/assets/icons/bg.svg')] bg-cover w-screen h-screen gap-20">
      <img
        src={ohaeng}
        alt="ohaeng
        "
        className="absolute top-24.5 left-0 object-cover z-0 w-screen"
      />
      <div className="relative z-10 flex flex-col items-center justify-center w-screen ">
        <header className="flex items-center justify-between w-full px-6.5 my-6">
          <p className="text-[20px] text-[#5A81FA] font-nanum-square-neo-400">
            UMC 10th Demo Day
          </p>
          <p className="text-[20px] text-[#5A81FA] font-nanum-square-neo-400">
            오늘의 터
          </p>
        </header>
        <div className="flex flex-col items-center justify-center mt-20">
          <Webcam
            audio={false}
            height={443}
            mirrored={true}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            width={619}
            videoConstraints={videoConstraints}
          />
          <button
            onClick={capture}
            className="mt-14.75 flex items-center justify-center w-30 h-19 px-4.25 py-2.75 bg-[#5A81FA] rounded-[60px] shadow-[0_2px_20px_rgba(90,129,250,0.4)]"
          >
            <img src={camera} alt="Camera Icon" />
          </button>
        </div>
      </div>
    </div>
  );
}
