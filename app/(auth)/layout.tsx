
import { ReactNode } from "react";


export default function AuthLayout({children}:{children: ReactNode}) {
  return (
    <div className="w-full min-h-screen bg-muted flex items-center justify-center p-4">
       {children}
     
      
     </div>
  )
}
