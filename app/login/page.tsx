"use client";

import Image from "next/image";
import portSudan from "../../assets/portsudanLight.png";
import bazaarcomLogo from "../../assets/bazaarcomLogo.png";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import usePost from "@/helper/requests";
export default function Home() {
  const { watch, setValue, handleSubmit } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const formValues = watch();
  const router = useRouter();

  const handleSignin = useMutation({
    mutationFn: async () =>
      await usePost({
        endPoint: "login",
        values: formValues,
      }),
    onSuccess: () => {
      router.push("homePage");
    },
  });
  return (
    <div className="flex justify-between items-center w-full h-full text-[#F5E0C8]">
      <form
        onSubmit={handleSubmit(() => handleSignin.mutate())}
        className="flex gap-3 flex-col items-center justify-center w-[50%]"
      >
        <p className="text-3xl font-bold ">تسجيل دخول</p>
        <div className="flex flex-col gap-2">
          <p className="text-xl">اسم المستخدم</p>
          <Input
            onChange={(e) => setValue("email", e.target.value)}
            name="email"
            type="email"
          />
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-xl">كلمة السر</p>
          <Input
            onChange={(e) => setValue("password", e.target.value)}
            name="password"
            type="password"
          />
          <p
            onClick={() => router.push("/signUp")}
            className="hover:cursor-pointer hover:underline"
          >
            إنشاء حساب
          </p>
          <Button type="submit" className="w-[110px]">
            تسجيل الدخل
          </Button>
        </div>
      </form>
      <div className="w-[50%] relative">
        <Image
          className="rounded-md w-full h-[550px]"
          src={portSudan}
          alt="portSudan"
        />
        {/* <Image
          className="absolute bottom-[1px] left-[2px] w-[200px] h-[200px]"
          src={bazaarcomLogo}
          alt="bazarcomLogo"
        /> */}
      </div>
    </div>
  );
}
