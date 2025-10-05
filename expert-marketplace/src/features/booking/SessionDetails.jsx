import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Button from "../../shared/ui/Button";

const industries = ["Technology", "Finance", "Healthcare", "Retail", "Other"];
const urgencyLevels = ["Not urgent", "Moderate", "Urgent"];

function SessionDetails({ onNext, onBack }) {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [file, setFile] = useState(null);
  const [draft, setDraft] = useState(() => localStorage.getItem("bookingDraft") || "");

  const onSubmit = (data) => {
    localStorage.setItem("bookingDraft", JSON.stringify(data));
    onNext();
  };

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (f && f.size <= 10 * 1024 * 1024) setFile(f);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      <div>
        <label className="font-semibold">Challenge Description</label>
        <textarea
          {...register("challenge", { required: true, minLength: 100, maxLength: 1000 })}
          className="w-full border rounded px-3 py-2 mt-1"
          maxLength={1000}
        />
        <div className="text-xs text-gray-500">{watch("challenge", "").length}/1000 characters</div>
        {errors.challenge && <span className="text-red-500 text-xs">Required (100-1000 chars)</span>}
      </div>
      <div>
        <label className="font-semibold">Specific Goals/Outcomes</label>
        <textarea {...register("goals", { required: true })} className="w-full border rounded px-3 py-2 mt-1" />
        {errors.goals && <span className="text-red-500 text-xs">Required</span>}
      </div>
      <div>
        <label className="font-semibold">Background Context</label>
        <textarea {...register("context")} className="w-full border rounded px-3 py-2 mt-1" />
      </div>
      <div>
        <label className="font-semibold">Industry/Domain</label>
        <select {...register("industry", { required: true })} className="w-full border rounded px-3 py-2 mt-1">
          {industries.map((ind) => <option key={ind} value={ind}>{ind}</option>)}
        </select>
        {errors.industry && <span className="text-red-500 text-xs">Required</span>}
      </div>
      <div>
        <label className="font-semibold">Urgency Level</label>
        <div className="flex gap-4 mt-1">
          {urgencyLevels.map((level) => (
            <label key={level} className="flex items-center gap-2">
              <input type="radio" value={level} {...register("urgency", { required: true })} />
              {level}
            </label>
          ))}
        </div>
        {errors.urgency && <span className="text-red-500 text-xs">Required</span>}
      </div>
      <div>
        <label className="font-semibold">File Upload</label>
        <input type="file" accept=".pdf,.doc,.docx,image/*" onChange={handleFileChange} className="w-full border rounded px-3 py-2 mt-1" />
        {file && <span className="text-xs text-gray-500">{file.name}</span>}
      </div>
      <div className="text-xs text-gray-500 mt-2">Information shared only with selected expert</div>
      <div className="flex justify-between mt-4">
        <Button variant="secondary" size="md" type="button" onClick={onBack}>Back</Button>
        <Button variant="primary" size="md" type="submit">Next</Button>
      </div>
    </form>
  );
}

export default SessionDetails;
