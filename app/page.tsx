"use client";

import Image from "next/image";
import SudaneesPople from "../assets/homepagephotos/sudaneesPeople.jpg";
import SudanDesert from "../assets/homepagephotos/SudanDesert.jpeg";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
export default function LoginPage() {
  const router = useRouter();
  return (
    <div className="text-[#F5E0C8] flex flex-col gap-5 items-center justify-start w-full min-h-screen">
      <div className="flex gap-5   bg-[#dd9846] p-5 rounded-md">
        <Image
          src={SudaneesPople}
          alt="sudaneesPeople"
          className="w-[300px] h-[300px] rounded-md"
        />
        <div className="flex flex-col gap-3">
          <h1 className="text-5xl">شنو هو "بزاركم"؟</h1>
          <p className="text-2xl">
            بزاركم هو موقع سوداني بسيط, فكرته إنك ما تضيع زمنك في المشاوير
            والتفتيش على البازارات السمحة. نحنا بنسهل ليك تلقى البازار المناسب
            ليك، نوريك هل فعلاً يستاهل تمشي ولا لأ، وتلقى عروض وسلع وأسعار كويسة
            من أماكن موثوقة. ودا كلو لو إنت من محبي البازارات وبتحب التمشية
            والتسوق. أما لو إنت صاحب بازار؟ فهنا الموضوع أحلى! نحنا في "بزاركم"
            بنوفر ليك خدمة الترويج لبازارك، نساعدك تحجز الطاولة، نجهز ليك
            المكان، ونوفر ليك كل المستلزمات البتحتاجها — من دون وجع راس. كلو دا
            بمقابل بسيط جدًا يخليك تركّز في شغلك، ونحن نتكفل بي الباقي.
          </p>
          <Button
            onClick={() => router.push("/login")}
            className="w-[200px] h-[50px] bg-[#6b2e14] border-none text-[#F5E0C8] border hover:cursor-pointer hover:shadow-[0_0_10px_#F5E0C8] border-[#F5E0C8]"
          >
            جربنا
          </Button>
        </div>
      </div>
      <div className="flex gap-5 mb-3 bg-[#dd9846] p-5 rounded-md max-h-[250px]">
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl">كيف بدأت فكرة "بزاركم"؟</h1>
          <p className="text-2xl">
            القصة بدأت من الجامعة، من وسط القاعات والنقاشات والمشاكل اليومية.
            عبدالله أمير وخالد المازري – شباب طموحين شافوا كيف الناس بتحب
            البازارات لكن بتعاني تلاقيها، وكيف أصحاب البازارات بيتعبوا في
            التنظيم والتجهيز. الفكرة جات من تجارب حقيقية: الزحمة، قلة المعلومات،
            والمجهود الكبير اللي بتبذلوه الناس عشان ينجح البازار. فقلنا: "ليه ما
            نعمل حل بسيط؟ ليه ما نوفر منصة تجمع الناس كلها — الزوار وأصحاب
            البازارات — في مكان واحد منظم وسهل؟" ومن هنا انطلقت فكرة "بزاركم".
          </p>
        </div>
        <Image
          src={SudanDesert}
          alt="sudaneesPeople"
          className="w-[300px]  rounded-md"
        />
      </div>
    </div>
  );
}
