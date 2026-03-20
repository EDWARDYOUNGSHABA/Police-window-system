import { useState } from "react";

function CaseRegistration() {
  const [caseTitle, setCaseTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ caseTitle, description });
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Register New Case</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Case Title"
          value={caseTitle}
          onChange={(e) => setCaseTitle(e.target.value)}
          className="border p-2 w-full"
        />

        <textarea
          placeholder="Case Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2 w-full"
        />

        <button className="bg-blue-900 text-white px-4 py-2 rounded">
          Register Case
        </button>
      </form>
    </div>
  );
}

export default CaseRegistration;