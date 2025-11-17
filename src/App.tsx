// import { useState } from "react";

// export default function App() {
//   const [file, setFile] = useState(null);
//   const [message, setMessage] = useState("");

//   const handleFileChange = (e) => {
//     setFile(e.target.files[0]);
//   };

//   const handleUpload = async () => {
//     if (!file) {
//       alert("Please select a file to upload.");
//       return;
//     }
//     const formData = new FormData();
//     formData.append("file", file);

//     const response = await fetch("http://127.0.0.1:5000/upload", {
//       method: "POST",
//       body: formData,
//     });
//     const text = await response.text();
//     setMessage(text);
//   };

//   const handleDownloadAll = async () => {
//     window.location.href = `http://127.0.0.1:5000/download-all`;
//   };

//   return (
//     <div className="p-5 flex flex-col items-center gap-4">
//       <h1 className="text-xl font-bold">Vehicle Service PDF Generator</h1>
//       <input type="file" onChange={handleFileChange} className="border p-2" />
//       <button onClick={handleUpload} className="bg-blue-500 text-white px-4 py-2 rounded">
//         Upload Excel
//       </button>
//       {message && <p className="text-green-600">{message}</p>}
//       <button onClick={handleDownloadAll} className="bg-green-500 text-white px-4 py-2 rounded">
//         Download All PDFs
//       </button>
//     </div>
//   );
// }


// ===========================================================================================

import { useState } from "react";

export default function App() {
  // const [file, setFile] = useState(null);
  const [file, setFile] = useState<File | null>(null);

  const [message, setMessage] = useState("");

  const [uploadMsg, setUploadMsg] = useState("");
  const [generateMsg, setGenerateMsg] = useState("");
  const [viewMsg, setViewMsg] = useState("");
  const [sendMsg, setSendMsg] = useState("");
  const [downloadMsg, setDownloadMsg] = useState("");

  // const handleFileChange = (e) => {
  //   setFile(e.target.files[0]);
  // };
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };
  

  const handleUpload = async () => {
    if (!file) {
      setUploadMsg("Please select a file to upload.");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("http://127.0.0.1:5000/upload", {
      method: "POST",
      body: formData,
    });

    if (response.ok) {
      setUploadMsg("✅ File uploaded successfully!");
    } else {
      setUploadMsg("❌ File upload failed!");
    }
    // const text = await response.text();
    // setMessage(text);
  };

  const handleGeneratePDFs = async () => {

    if (!file) {
    setGenerateMsg("❌ Please upload an Excel file first.");
    return;
  }
    const formData = new FormData();
    formData.append("file", file); // ✅ matches `request.files["file"]` in Flask

    const response = await fetch("http://127.0.0.1:5000/generate-pdf", { 
      method: "POST" ,
      // headers: { "Content-Type": "application/json" },
      // body: JSON.stringify({}), // 👈 send an empty JSON object
      body: formData, // ✅ no headers needed for FormData
    });
    const data = await response.json();

    if (response.ok) {
      setGenerateMsg("✅ PDFs generated successfully!");
    } else {
      setGenerateMsg(`❌ ${data.error || "Failed to generate PDFs"}`);
    }
    // setMessage(data.message);
  };


  
  const [valuatorId, setValuatorId] = useState("");

  const handleViewPayslip = async () => {
    if (!valuatorId) {
      alert("Please enter a valuator ID to view the payslip.");
      return;
    }
    try {
      // const response = await fetch(`http://127.0.0.1:5000/view-payslip/${valuatorId}?t=${Date.now()}`);
      const response = await fetch(
        `http://127.0.0.1:5000/view-payslip/${valuatorId}?t=${Date.now()}`
      );
      if (!response.ok) throw new Error("Payslip not found");

      const blob = await response.blob();
      const pdfUrl = URL.createObjectURL(blob);
      window.open(pdfUrl, "_blank");

      setViewMsg(`✅ Viewing payslip for ID: ${valuatorId}`);

    } catch (error) {
      if (error instanceof Error) {
        alert("Error viewing payslip: " + error.message);
      } else {
        alert("Error viewing payslip: " + String(error));
      }
    }
  };


  const handleSendAllMails = async () => {
    try {
      const response = await fetch("http://127.0.0.1:5000/send-all-mails", { method: "POST" });
      const data = await response.json();
      // alert(data.message || data.error);

      if (response.ok) {
        setSendMsg("✅ All emails sent successfully!");
      } else {
        setSendMsg(`❌ ${data.error || "Failed to send emails"}`);
      }

    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      } else {
        alert("Unknown error occurred");
      }
    }
  };

  const handleDownloadAll = async () => {
    setDownloadMsg("✅ Download started...");
    window.location.href = `http://127.0.0.1:5000/download-all`;
  };

  // ===================================================================================================

return (
  <div
    className="min-h-screen flex flex-col items-center justify-start py-10"
    style={{ backgroundColor: "#0b0732" }}
  >
    <h1 className="text-white text-5xl font-extrabold mb-8 text-center">
      Vehicle Service PDF Generator
    </h1>

    {/* GRID CONTAINER (forced 2 columns via inline style) */}
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "12px",
        width: "100%",
        maxWidth: "820px",
        background: "#0b0732",
        padding: "24px",
        borderRadius: "12px",
        boxShadow: "0 10px 20px rgba(0,0,0,0.12)",
      }}
    >
      {/* File input spans both columns */}
      
      <input
        type="file"
        onChange={handleFileChange}
        className="border p-2"
        style={{ gridColumn: "1 / -1" }}
      />

      <div className="flex flex-col">

        <button onClick={handleUpload} className="bg-blue-500 text-white px-6 py-2 rounded">
          Upload Excel
        </button>

        {uploadMsg && (
              <span className="text-sm mt-1" style={{ color: uploadMsg.startsWith("✅") ? "green" : "red" }}>
                {uploadMsg}
              </span>
            )}

      </div>

      
      <div className="flex flex-col">
        <button onClick={handleGeneratePDFs} 
        className="bg-purple-500 text-white px-6 py-2 rounded">
          Generate Payslips
        </button>
       
        {generateMsg && (
            <span className="text-sm mt-1" style={{ color: generateMsg.startsWith("✅") ? "green" : "red" }}>
              {generateMsg}
            </span>
          )}
      </div>

      {/* Valuator ID spans both columns */}

      <div className="flex items-center gap-3" style={{ gridColumn: "1 / -1" }}>
         <label className="font-medium text-gray-700 whitespace-nowrap"> Enter Valuator ID:</label>
      </div>
      <input
        type="text"
        placeholder="Enter Valuator ID"
        value={valuatorId}
        onChange={(e) => setValuatorId(e.target.value)}
        className="border p-2"
        // style={{ gridColumn: "1 / -1" }}
      />
      {/* <span className="text-gray-700 font-medium">Enter Valuator ID</span> */}
      <div className="flex flex-col">
        <button onClick={handleViewPayslip} 
          className="bg-yellow-500 text-white px-6 py-2 rounded">
          View Payslip
        </button>

        {viewMsg && (
            <span className="text-sm mt-1" style={{ color: viewMsg.startsWith("✅") ? "green" : "red" }}>
              {viewMsg}
            </span>
          )}
      </div>

      <div className="flex flex-col">
        <button onClick={handleSendAllMails} 
          className="bg-red-500 text-white px-6 py-2 rounded">
          Send All Emails
        </button>

        {sendMsg && (
            <span className="text-sm mt-1" style={{ color: sendMsg.startsWith("✅") ? "green" : "red" }}>
              {sendMsg}
            </span>
          )}
      </div>

      {/* Download button spans both columns */}
      <div className="flex flex-col" style={{ gridColumn: "1 / -1" }}>
          <button
            onClick={handleDownloadAll}
            className="bg-green-500 text-white px-6 py-2 rounded"
            style={{ gridColumn: "1 / -1" }}
          >
            Download All PDFs
          </button>

          {downloadMsg && (
            <span className="text-sm mt-1" style={{ color: downloadMsg.startsWith("✅") ? "green" : "red" }}>
              {downloadMsg}
            </span>
          )}
        </div>
    </div>

    {message && (
      <p className="mt-4 bg-white text-green-700 px-4 py-2 rounded shadow">{message}</p>
    )}

    {/* Footer */}
    <footer className="text-white text-sm mt-6">Ligiotec Solutions Private Limited</footer>

  </div>
);

  
}


// =============================================================================================================

