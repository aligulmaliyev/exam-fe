import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useNavigate } from "react-router-dom"
import { toast } from "sonner"
import type { Resolver } from "react-hook-form"
import { loginSchema, type LoginFormValues } from "@/features/auth/schemas/login.schema"
import { useLogin } from "@/features/auth/hooks/useLogin"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function LoginPage() {
  const navigate = useNavigate()
  const loginMutation = useLogin()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) as Resolver<LoginFormValues> })

  function onSubmit(values: LoginFormValues) {
    loginMutation.mutate(values, {
      onSuccess: () => navigate("/admin"),
      onError: () => toast.error("E-poçt və ya şifrə yanlışdır"),
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Admin girişi</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email">E-poçt</Label>
            <Input id="email" type="email" placeholder="admin@example.com" {...register("email")} />
            {errors.email && <p className="text-xs text-brand-danger">{errors.email.message}</p>}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="password">Şifrə</Label>
            <Input id="password" type="password" {...register("password")} />
            {errors.password && <p className="text-xs text-brand-danger">{errors.password.message}</p>}
          </div>
          <Button type="submit" disabled={loginMutation.isPending} className="mt-2">
            {loginMutation.isPending ? "Daxil olunur..." : "Daxil ol"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
