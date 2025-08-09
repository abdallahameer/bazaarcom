"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import usePost from "../../helper/requests";
export default function SignUp() {
  const { handleSubmit, setValue, watch } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const formValues = watch();

  const handleAddUser = useMutation({
    mutationFn: async () =>
      await usePost({ endPoint: "signup", values: formValues }),
  });

  return (
    <form
      onSubmit={handleSubmit(() => {
        handleAddUser.mutate();
      })}
      className="w-full h-full flex flex-col justify-start items-center gap-4"
    >
      <div className="w-full flex flex-col items-center gap-1 text-[#F5E0C8] text-3xl">
        <h1>إنضم لعائلة</h1>
        <h1>بزاركم</h1>
      </div>
      <div className="flex flex-col gap-4">
        <Input
          onChange={(e) => setValue("name", e.target.value)}
          label="إسم المستخدم"
          type="text"
          name="name"
        />
        <Input
          onChange={(e) => setValue("email", e.target.value)}
          label="البريد الإلكتروني"
          type="email"
          name="email"
        />
        <Input
          onChange={(e) => setValue("password", e.target.value)}
          label="كلمة المرور"
          type="password"
          name="password"
        />
        <Input
          onChange={(e) => setValue("confirmPassword", e.target.value)}
          label="تأكيد كلمة المرور"
          type="password"
          name="confirmPassword"
        />

        <Button type="submit">إنشاء الحساب</Button>
      </div>
    </form>
  );
}
