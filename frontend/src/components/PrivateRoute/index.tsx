import { useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";

export default function PrivateRoute ({children} : {children : ReactNode}) {
    const router = useRouter()
    const [isAuthenticated, setisAuthenticated] = useState(false)

    useEffect(() => {
        const token = localStorage.getItem('token')

        if (!token) {
            router.push('/')
        } else {
            setisAuthenticated(true)
        }

    }, [])

    return isAuthenticated ? children : null
}