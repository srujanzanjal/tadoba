import { LoginForm } from "@/components/auth/login-form"
import { Navbar } from "@/components/layout/navbar"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-6xl">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-2 text-balance">CoExist Tadoba</h1>
            <p className="text-lg text-muted-foreground text-balance">
              Wildlife Monitoring & Community Safety Platform
            </p>
          </div>
          <div className="flex justify-center">
            <LoginForm />
          </div>
        </div>
      </main>
    </div>
  )
}
