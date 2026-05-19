"use client";

import axios from "axios";

import { useRouter } from "next/navigation";

import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

/* =========================
   TYPES
========================= */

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

/* =========================
   TRANSLATIONS
========================= */

const translations = {

  en: {

    heading:
      "Smart Grain Analyser",

    aiImageAnalysis:
      "AI Image Analysis",

    goodQuality:
      "Good Quality",

    damaged:
      "Damaged", 

    badQuality:
      "Bad Quality",

    foreignParticles:
      "Foreign Particles",

    grainComposition:
      "Grain Composition",

    aiqualitybreakdown:
      "AI quality breakdown",

    wholeGrain:
      "Whole Grain",

    brokenGrain:
      "Broken Grain",

    discolored:
      "Discolored",

    immature:
      "Immature",

    weevil:
      "Weevil",

    foreign:
      "Foreign",

    qualityAnalysis:
      "Quality Analysis",

    goodGrains:
      "Good Grains",

    defectiveGrains:
      "Defective Grains",

    organicForeignMatter:
      "Organic Foreign Matter",

    inorganicForeignMatter:
      "Inorganic Foreign Matter",

    fungus:
      "Fungus",

    weevilled:
      "Weevilled",
    
    uploadGrainImage: "upload Grain Image",
    uploadImage:"upload Image",
    previousGrainImages:"previous Grain Images",
    removeImage:"remove Image",
    grainSize:"grainSize",
    moisture:"moisture",
    protein:"protein",
    brokengrain:"broken grain",
    grainReport:"grain Report",
    downloadReport:"Download Report"
  },

  ta: {

    heading:
      "ஸ்மார்ட் தானிய பகுப்பாய்வாளர்",

    aiImageAnalysis:
      "AI பட பகுப்பாய்வு",

    goodQuality:
      "நல்ல தரம்",

    damaged:
      "சேதமடைந்தது",

    badQuality:
      "மோசமான தரம்",

    foreignParticles:
      "வெளிப்பொருட்கள்",

    grainComposition:
      "தானிய அமைப்பு",

    aiqualitybreakdown:
      "AI தர பகுப்பாய்வு",

    wholeGrain:
      "முழு தானியம்",

    brokenGrain:
      "உடைந்த தானியம்",

    discolored:
      "நிறமாற்றம்",

    immature:
      "முழுமையாக வளராதது",

    weevil:
      "பூச்சி தாக்கம்",

    foreign:
      "வெளிப்பொருள்",

    qualityAnalysis:
      "தர பகுப்பாய்வு",

    goodGrains:
      "நல்ல தானியங்கள்",

    defectiveGrains:
      "சேதமடைந்த தானியங்கள்",

    organicForeignMatter:
      "கரிம வெளிப்பொருள்",

    inorganicForeignMatter:
      "கரிமமற்ற அயல்பொருள்",

    fungus:
      "பூஞ்சை",

    weevilled:
      "பூச்சி பாதிப்பு",
    uploadGrainImage: "தானியப் படத்தை பதிவேற்று",
    uploadImage:"படத்தைப் பதிவேற்றவும்",
    previousGrainImages:"முந்தைய தானியப் படங்கள்",
    removeImage:"படத்தை அகற்று",
    grainSize:"தானிய அளவு",
    moisture:"ஈரப்பதம்",
    protein:"புரதம்",
    brokengrain:"உடைந்த தானியம்",
    grainReport:"தானிய அறிக்கை",
    downloadReport:"அறிக்கையைப் பதிவிறக்கவும்"
  },
};

/* =========================
   CONTEXT TYPE
========================= */

export interface AppContextType {

  user: UserData | null;

  userList: UserData[];

  userDetails: UserData | null;

  login: (
    formData: LoginData
  ) => Promise<void>;

  register: (
    formData: RegisterData
  ) => Promise<void>;

  getUser: (
    id: string
  ) => Promise<void>;

  getUsers: () => Promise<void>;

  /* LANGUAGE */

  language: "en" | "ta";

  setLanguage: React.Dispatch<
    React.SetStateAction<
      "en" | "ta"
    >
  >;

  t: typeof translations.en;
}

/* =========================
   CONTEXT
========================= */

const AppContext =
  createContext<
    AppContextType | undefined
  >(undefined);

/* =========================
   PROVIDER
========================= */

const ContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {

  const router = useRouter();

  /* USERS */

  const [user, setUser] =
    useState<UserData | null>(
      null
    );

  const [userList, setUserList] =
    useState<UserData[]>([]);

  const [
    userDetails,
    setUserDetails,
  ] = useState<UserData | null>(
    null
  );

  /* LANGUAGE */

  const [
    language,
    setLanguage,
  ] = useState<"en" | "ta">(
    "en"
  );

  const t =
    translations[language];

  /* LOGIN */

  const login = async (
    formData: LoginData
  ) => {

    try {

      const res =
        await axios.post(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/login`,
          formData
        );

      if (
        res.status === 200 ||
        res.status === 201
      ) {

        setUser(res.data.user);

        router.push("/");
      }

    } catch (err) {

      console.error(err);

    }
  };

  /* REGISTER */

  const register = async (
    formData: RegisterData
  ) => {

    try {

      const res =
        await axios.post(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/register`,
          formData
        );

      if (
        res.status === 200 ||
        res.status === 201
      ) {

        router.push(
          "/auth/login"
        );
      }

    } catch (err) {

      console.error(err);

    }
  };

  /* GET USER */

  const getUser = async (
    id: string
  ) => {

    try {

      const res =
        await axios.get(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/users/${id}`
        );

      setUserDetails(
        res.data.user
      );

    } catch (err) {

      console.error(err);

    }
  };

  /* GET USERS */

  const getUsers = async () => {

    try {

      const res =
        await axios.get(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/users`
        );

      setUserList(
        res.data.users
      );

    } catch (err) {

      console.error(err);

    }
  };

  useEffect(() => {

    getUsers();

  }, []);

  return (

    <AppContext.Provider
      value={{

        user,
        userList,
        userDetails,

        login,
        register,
        getUser,
        getUsers,

        language,
        setLanguage,
        t
      }}
    >

      {children}

    </AppContext.Provider>
  );
};

/* =========================
   CUSTOM HOOK
========================= */

export const useAppContext =
  () => {

    const context =
      useContext(AppContext);

    if (!context) {

      throw new Error(
        "useAppContext must be used inside ContextProvider"
      );
    }

    return context;
  };

export default ContextProvider;