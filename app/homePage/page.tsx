"use client";
import { Input } from "@/components/ui/input";
import { push, ref, set } from "firebase/database";
import { database, db } from ".././firebaseConfig";
import {
  LucideCamera,
  LucideEllipsisVertical,
  LucideHeart,
  LucideUserRound,
  LucideVideo,
} from "lucide-react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import mojojojo from "../../assets/mojojojo.jpeg";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { getDocs, collection } from "firebase/firestore";


interface Post {
  id: string;
  title?: string;
  content?: string;
}


export default function HomePage() {

  const [postsData, setPostsData] = useState<Post[]>([])
  
  const { watch, setValue, reset } = useForm({
    defaultValues: {
      text: "",
      image: "",
    },
  });
  const formValues = watch();


  const getDataFromFireBase = async () => {
    const querySnapshot = await getDocs(collection(db, "posts"));

    const data: Post[] = [];
    querySnapshot.forEach((doc) => data.push({id: doc.id, ...doc.data()}))

    return data;
  }

  const handleAddPost = async () => {
    try {
      const postRef = ref(database, "posts");
      const newPostRef = push(postRef);

      set(newPostRef, {
        text: formValues.text,
        image: formValues.image,
      });
      reset();
      alert("تم نشر بازاركم");
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
       const fetchData = async () => {
      const data = await getDataFromFireBase();
      setPostsData(data); // ✅ works now
    };

    fetchData();
  
  }, [])

  console.log(postsData)

  return (
    <div className=" flex justify-center w-full">
      <div className="flex flex-col gap-3 w-[50%]  p-3">
        <div className="sticky top-0 z-10 bg-[#F5E0C8] rounded-lg w-full p-2.5">
          <div className="flex flex-col gap-2">
            <Input
              onChange={(e) => setValue("text", e.target.value)}
              className="w-full"
              placeholder="اعلن لي بازارك"
              value={formValues.text}
            />
            <hr className="w-full h-[1px] border-[#6b2e14]" />
            <div className="flex justify-between gap-1 w-full">
              <label
                htmlFor="video"
                className="flex gap-2 w-full items-end text-[#6b2e14] hover:cursor-pointer"
              >
                <LucideVideo />
                <p>ضيف فديو</p>
                <Input id="video" className="hidden" type="file" />
              </label>
              <div className=" w-0.5 bg-[#6b2e14]"></div>
              <label
                htmlFor="image"
                className="flex gap-2 w-full items-end text-[#6b2e14] hover:cursor-pointer"
              >
                <LucideCamera />
                <p>ضيف صورة</p>
                <Input
                  onChange={(e) => setValue("image", e.target.value)}
                  id="image"
                  className="hidden"
                  type="file"
                />
              </label>
            </div>
            <Button onClick={handleAddPost} className="w-full">
              نشر
            </Button>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          {Array.from({ length: 5 }, (_, i) => i + 1).map((_, index) => {
            return (
              <div
                key={index}
                className=" flex flex-col gap-2 p-2 w-full  bg-[#F5E0C8] rounded-lg"
              >
                <div className="w-full flex justify-between items-center">
                  <div className="w-full flex gap-2 items-center">
                    <div className=" items-end p-2 w-fit h-fit border  bg-[#6b2e14] rounded-full">
                      <LucideUserRound />
                    </div>
                    <p>Abdallah_Ameer</p>
                  </div>
                  <LucideEllipsisVertical />
                </div>
                <div className="flex flex-col gap-2 w-full">
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Dolor dolorum exercitationem dicta eligendi laboriosam
                    reprehenderit facilis nemo laudantium illo fugiat amet,
                    excepturi obcaecati neque nostrum soluta ab nisi corporis.
                    Ab!
                  </p>
                  <Image
                    className="w-full h-[200px]"
                    src={mojojojo}
                    alt="test_photo"
                  />
                </div>
                <hr className="w-full h-0.5 bg-[#6b2e14]" />
                <div className="flex justify-between gap-1 w-full">
                  <LucideHeart />
                  <div className=" w-0.5 bg-[#6b2e14]"></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
