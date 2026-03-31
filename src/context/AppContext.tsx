"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { createContext, useContext, useState, useEffect } from "react";

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface UserData {
  _id: string;
  name: string;
  email: string;
  role: string;
}

export interface AppContextType {
  user: UserData | null;
  userList: UserData[];
  userDetails: UserData | null;
  login: (formData: LoginData) => Promise<void>;
  register: (formData: RegisterData) => Promise<void>;
  getUser: (id: string) => Promise<void>;
  getUsers: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const ContextProvider = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();

  const [user, setUser] = useState<UserData | null>(null);
  const [userList, setUserList] = useState<UserData[]>([]);
  const [userDetails, setUserDetails] = useState<UserData | null>(null);

  const login = async (formData: LoginData) => {
    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/login`,
        formData
      );

      if (res.status === 200 || res.status === 201) {
        setUser(res.data.user); // ✅ store user
        router.push("/");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const register = async (formData: RegisterData) => {
    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/register`,
        formData
      );

      if (res.status === 200 || res.status === 201) {
        router.push("/auth/login");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const getUser = async (id: string) => {
    try {
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/users/${id}`
      );

      setUserDetails(res.data.user);
    } catch (err) {
      console.error(err);
    }
  };

  const getUsers = async () => {
    try {
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/users`
      );

      setUserList(res.data.users); 
      console.log(res.data.users);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <AppContext.Provider
      value={{ user, userList, userDetails, getUsers, login, register, getUser }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used inside ContextProvider");
  }
  return context;
};

export default ContextProvider;