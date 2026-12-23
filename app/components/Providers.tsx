"use client";
import { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "@/store";
import { useGetMeQuery } from "@/store/api";
import { useAuthStore } from "@/store/auth-store";


// Refreshes the stored used from the API, so a role change shows up on the next page load
function SessionSync() {
  const token = useAuthStore((s) => s.token);
  const setUser = useAuthStore((s) => s.setUser);
  const { data } = useGetMeQuery(undefined, { skip: !token });
  useEffect(() => {
    if (data) setUser(data);
  }, [data, setUser]);
  return null;
}

export default function Providers({ children}: { children: React.ReactNode }) {
   useEffect(() => {
    useAuthStore.persist.rehydrate();
   }, []);

   
    return (
      <Provider store={store}>
        <SessionSync />
        {children}
      </Provider>
    );
}