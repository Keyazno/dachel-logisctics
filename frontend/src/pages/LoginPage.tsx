import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"

export default function LoginPage() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    try {
      const response = await fetch("http://localhost:8000/api/token/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      })

      if (!response.ok) throw new Error("Invalid credentials")

      const data = await response.json()
      localStorage.setItem("access", data.access)
      localStorage.setItem("refresh", data.refresh)
      window.location.href = "/dashboard"
    } catch (err: any) {
      setError(err.message || "Something went wrong")
    }
  }

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-gray-100 px-4">
      <Card className="w-1/3 max-w-xl shadow-xl rounded-xl p-6">
        <CardHeader className="text-center">
          <CardTitle>Login </CardTitle>
          
        </CardHeader>

        <CardContent className="flex flex-col items-center text-black">
          <form onSubmit={handleLogin} className="flex flex-col items-center gap-10 w-full max-w-[20rem]">
            <div className="flex flex-col w-full gap-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="your_username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className= "placeholder-gray-400 text-white"
              />
            </div>

            <div className="flex flex-col w-full gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                <a
                  href="#"
                  className="ml-auto text-sm underline-offset-4 hover:underline"
                >
                  Forgot your password?
                </a>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && <p className="text-red-500 text-sm text-center">{error}</p>}

            <Button type="submit" className="w-full">
              Login
            </Button>


            <p className="text-sm text-gray-500 text-center mt-2">
              Don’t have an account?{" "}
              <a href="/register" className="text-blue-600 hover:underline">
                Register
              </a>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
