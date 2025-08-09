import Image from "next/image";
import Pyramid from "../../assets/homepagephotos/sudaneesPyramids.png";
import SudaneesPople from "../../assets/homepagephotos/sudaneesPeople.jpg";
import SudanNile from "../../assets/homepagephotos/aBoatInNile.png";

export default function LoginPage() {
  return (
    <div className="flex items-center flex-col  justify-between w-full h-full">
      <div className="flex justify-between w-full h-full">
        <div className="flex flex-col gap-6 text-[#F5E0C8] w-[100%]">
          <div className="flex flex-col gap-3">
            <h1 className="text-3xl">شنو هو "بزاركم"؟</h1>
            <p className="text-lg">
              بزاركم هو موقع سوداني بسيط, فكرته إنك ما تضيع زمنك في المشاوير
              والتفتيش على البازارات السمحة. نحنا بنسهل ليك تلقى البازار المناسب
              ليك، نوريك هل فعلاً يستاهل تمشي ولا لأ، وتلقى عروض وسلع وأسعار
              كويسة من أماكن موثوقة. ودا كلو لو إنت من محبي البازارات وبتحب
              التمشية والتسوق. أما لو إنت صاحب بازار؟ فهنا الموضوع أحلى! نحنا في
              "بزاركم" بنوفر ليك خدمة الترويج لبازارك، نساعدك تحجز الطاولة، نجهز
              ليك المكان، ونوفر ليك كل المستلزمات البتحتاجها — من دون وجع راس.
              كلو دا بمقابل بسيط جدًا يخليك تركّز في شغلك، ونحن نتكفل بي الباقي.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h1 className="text-3xl">كيف بدأت فكرة "بزاركم"؟</h1>
            <p className="text-lg">
              القصة بدأت من الجامعة، من وسط القاعات والنقاشات والمشاكل اليومية.
              عبدالله أمير وخالد المازري – شباب طموحين شافوا كيف الناس بتحب
              البازارات لكن بتعاني تلاقيها، وكيف أصحاب البازارات بيتعبوا في
              التنظيم والتجهيز. الفكرة جات من تجارب حقيقية: الزحمة، قلة
              المعلومات، والمجهود الكبير اللي بتبذلوه الناس عشان ينجح البازار.
              فقلنا: "ليه ما نعمل حل بسيط؟ ليه ما نوفر منصة تجمع الناس كلها —
              الزوار وأصحاب البازارات — في مكان واحد منظم وسهل؟" ومن هنا انطلقت
              فكرة "بزاركم".
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h1 className="text-3xl">مين نحنا؟</h1>
            <ul className="flex flex-col gap-3">
              <div className="flex flex-col gap-3">
                <li className="text-2xl">عبدالله أمير</li>
                <p className="text-lg">
                  طالب سابق في جامعة الخرطوم، كان بيقرأ اللغة الألمانية وعلم
                  النفس، لكن الشغف بالبرمجة أخده في اتجاه تاني. عبدالله حالياً
                  شغال كـ Front-End Developer في شركة "جرس" بالسعودية، وعندو
                  خبرة كويسة في HTML، CSS، JavaScript، React، Next.js، Tailwind،
                  وغيرها من المكتبات. هو المسؤول عن واجهة الموقع وتجربة
                  المستخدم.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <li className="text-2xl">خالد عبدالعزيز المازري</li>
                <p className="text-lg">
                  زميل عبدالله، وقائد دفعة 2021 لقسم اللغة الفرنسية بجامعة
                  الخرطوم. خالد بيتحدث الفرنسية بطلاقة، وبيشتغل كـ مدير لمشروع
                  "بزاركم". هو العقل الإداري والتنظيمي وراء الفكرة، وعندو شغف
                  حقيقي بخدمة الناس وتنظيم الأحداث.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <li className="text-2xl">أحمد خميس</li>
                <p className="text-lg">
                  شاب موهوب تخرّج من المدرسة الثانوية، متخصص في Fullstack
                  Development باستخدام MERN Stack (MongoDB, Express, React,
                  Node.js). أحمد مسؤول عن الجانب الخلفي للموقع (Backend)، وضامن
                  إنو كل حاجة تمشي بالسلاسة المطلوبة.
                </p>
              </div>
            </ul>
          </div>
        </div>
        <div className="relative flex flex-col items-end justify-center w-full h-full">
          <div className=" bottom-[100px] right-[1px] absolute rotate-6 border-8 border-[#F5E0C8]">
            <Image
              src={Pyramid}
              alt="sudaneesPyramids"
              className="w-[350px] h-[350px]"
            />
          </div>
          <div className=" absolute right-[1px] top-[300px] rotate-[-10deg] border-8 border-[#F5E0C8]">
            <Image
              src={SudaneesPople}
              alt="sudaneesPeople"
              className="w-[350px] h-[350px]"
            />
          </div>
          <div className=" absolute right-[1px] top-[580px] rotate-6 border-8 border-[#F5E0C8]">
            <Image
              src={SudanNile}
              alt="SudanNile"
              className="w-[350px] h-[350px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
