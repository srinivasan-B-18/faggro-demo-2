"use client";

import GrainQuality from "@/components/grain/GrainQuality";

import GrainComposition from "@/components/grain/GrainComposition";

import GrainReport from "@/components/grain/GrainReport";

import GrainImage from "@/components/grain/GrainImage";

import GrainImagePrev from "@/components/grain/GrainImagePrev";

import AiImage from "@/components/grain/AiImage";

import { useAppContext } from "@/context/AppContext";

const Page = () => {

  const {
    language,
    setLanguage,
    t
  } = useAppContext();

  return (

    <div className="p-4">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-7">

        <h1 className="text-xl font-semibold text-[#4AB44C]">

          {t.heading}

        </h1>

        <select
          value={language}
          onChange={(e) =>
            setLanguage(
              e.target.value as "en" | "ta"
            )
          }
          className="border border-[#4AB44C] rounded-lg px-6 text-xs  py-2 outline-none"
        >

          <option value="en">
            English
          </option>

          <option value="ta">
            தமிழ்
          </option>

        </select>

      </div>

      {/* TOP */}
      <div className="grid grid-cols-3 gap-4">

        <GrainImage />

        <GrainImagePrev />

        <AiImage />

      </div>

      {/* MIDDLE */}
      <div className="mt-4 grid grid-cols-2 gap-4">

        <GrainComposition />

        <GrainReport />

      </div>

      {/* BOTTOM */}
      <GrainQuality />

    </div>
  );
};

export default Page;