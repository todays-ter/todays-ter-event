import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import frame1 from "../assets/frame1.png";
import frame2 from "../assets/frame2.png";
import frame3 from "../assets/frame3.png";
import frame4 from "../assets/frame4.png";
import ohaeng from "../assets/icons/ohaeg2.svg";
import { supabase } from "../supabase"; // supabase 클라이언트 임포트

export default function DecoPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isUploading, setIsUploading] = useState(false);
  const [previewUrlState, setPreviewUrlState] = useState<string>("");

  const img = location.state?.img;

  useEffect(() => {
    const loadPreview = async () => {
      try {
        const combinedImage = await combineImageAndFrame(img, frame1);
        setPreviewUrlState(combinedImage);
      } catch (error) {
        console.error("미리보기 생성 실패:", error);
        setPreviewUrlState(img);
      }
    };

    if (img) {
      loadPreview();
    }
  }, [img]);

  if (!img) {
    return <div>사진을 불러올 수 없습니다. 다시 촬영해 주세요!</div>;
  }

  // 이미지 합성 함수 (기존 로직 유지)
  const combineImageAndFrame = async (
    userPhotoBase64: string,
    frameImageUrl: string,
  ): Promise<string> => {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d")!;
      const photo = new Image();
      const frame = new Image();

      frame.src = frameImageUrl;
      frame.onload = () => {
        canvas.width = frame.naturalWidth;
        canvas.height = frame.naturalHeight;
        photo.src = userPhotoBase64;
        photo.onload = () => {
          ctx.drawImage(photo, 42, 43, 619, 443);
          ctx.drawImage(frame, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/png"));
        };
        photo.onerror = () => reject(new Error("사진 로드 실패"));
      };
      frame.onerror = () => reject(new Error("프레임 로드 실패"));
    });
  };

  // 합성 후 Supabase에 업로드하고 페이지를 이동시키는 핸들러
  const handleComplete = async () => {
    if (isUploading) return;
    setIsUploading(true);

    try {
      // // 1. 이미지 합성
      // const combinedImage = await combineImageAndFrame(img, frameUrl);

      // 2. Base64를 Blob으로 변환
      const blob = await (await fetch(previewUrlState)).blob();
      const fileName = `tamingo_${Date.now()}.png`;

      // 3. Supabase Storage 업로드
      const { error } = await supabase.storage
        .from("photos") // 설정하신 버킷 이름
        .upload(fileName, blob, {
          contentType: "image/png",
        });

      if (error) throw error;

      // 4. 업로드된 파일의 Public URL 가져오기
      const {
        data: { publicUrl },
      } = supabase.storage.from("photos").getPublicUrl(fileName);

      // 5. 결과 페이지로 URL을 가지고 이동
      navigate("/result", { state: { url: publicUrl } });
    } catch (error) {
      console.error("처리 중 에러 발생:", error);
      alert("사진 저장에 실패했습니다. 다시 시도해 주세요.");
    } finally {
      setIsUploading(false);
    }
  };

  const clickFrame = (frameUrl: string) => {
    setPreviewUrlState("");
    combineImageAndFrame(img, frameUrl)
      .then((combined) => setPreviewUrlState(combined))
      .catch((error) => {
        console.error("프레임 적용 실패:", error);
        alert("프레임 적용에 실패했습니다. 다시 시도해 주세요.");
      });
  };

  return (
    <div className="relativ bg-[url('/src/assets/icons/bg.svg')] bg-cover w-screen h-screen gap-20">
      <img
        src={ohaeng}
        alt="ohaeng
        "
        className="absolute top-24.5 left-0 object-cover z-0 w-screen"
      />
      <div className="relative z-10 flex flex-col items-center justify-center w-screen">
        <header className="flex items-center justify-between w-full px-6.5 my-6">
          <p className="text-[20px] text-[#5A81FA] font-nanum-square-neo-400">
            UMC 10th Demo Day
          </p>
          <p className="text-[20px] text-[#5A81FA] font-nanum-square-neo-400">
            오늘의 터
          </p>
        </header>
        <div className="flex items-center justify-center mt-7 gap-14">
          {/* 왼쪽: 찍은 사진 미리보기 */}
          <div className="mr-8">
            <img src={previewUrlState} alt="Captured" className="w-160.75" />
          </div>

          {/* 오른쪽: 프레임 선택 영역 */}
          <div className="flex flex-col gap-3 items-center justify-center">
            <div
              className="cursor-pointer hover:scale-105 transition-transform border-4 border-transparent hover:border-[#FF8FAB] rounded-lg overflow-hidden"
              onClick={() => clickFrame(frame1)}
            >
              <img src={frame1} alt="Frame 1" className="w-40" />
            </div>
            <div
              className="cursor-pointer hover:scale-105 transition-transform border-4 border-transparent hover:border-[#FF8FAB] rounded-lg overflow-hidden"
              onClick={() => clickFrame(frame2)}
            >
              <img src={frame2} alt="Frame 2" className="w-40" />
            </div>
            <div
              className="cursor-pointer hover:scale-105 transition-transform border-4 border-transparent hover:border-[#FF8FAB] rounded-lg overflow-hidden"
              onClick={() => clickFrame(frame3)}
            >
              <img src={frame3} alt="Frame 3" className="w-40" />
            </div>
            <div
              className="cursor-pointer hover:scale-105 transition-transform border-4 border-transparent hover:border-[#FF8FAB] rounded-lg overflow-hidden"
              onClick={() => clickFrame(frame4)}
            >
              <img src={frame4} alt="Frame 4" className="w-40" />
            </div>
          </div>
        </div>
        <button
          onClick={() => handleComplete()}
          className="mt-4 flex justify-center items-center w-65 h-19 px-4.25 py-2.75 rounded-[60px] bg-[#5A81FA] text-[30px] text-white font-nanum-square-neo-800 shadow-[0_2px_20px_rgba(90,129,250,0.4)]"
        >
          다운 받기
        </button>
      </div>

      {/* 로딩 표시 */}
      {isUploading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 z-50">
          <div className="text-white text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white mx-auto mb-4"></div>
            <p className="text-xl font-bold font-nanum-square-neo-700">
              오늘의 터와 데모데이 추억 사진 만드는 중...
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
