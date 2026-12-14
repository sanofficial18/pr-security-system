
import React, { useState } from "react";
import { Calculator, MessageCircle } from "lucide-react";
import "./CostCalculator.css";
import { jsPDF } from "jspdf";

const cameraPrices = {
  HD: 1500,
  IP: 3000,
  "Wi-Fi": 2000,
};

const recorderPrices = {
  DVR: 2500,
  NVR: 3500,
};

const storagePrices = {
  "500GB": 2000,
  "1TB": 3000,
  "2TB": 4500,
};


const loadLogo = () => {
  return new Promise((resolve, reject) => {
    const image = new Image();

    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;

      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0);

      resolve(canvas.toDataURL("image/png"));
    };

    image.onerror = () => reject(
      new Error("Could not load PR Security System logo")
    );

    image.src = "/pr-security-logo.webp";
  });
};


function CostCalculator() {
  const [cameraCount, setCameraCount] = useState(2);
  const [cameraType, setCameraType] = useState("HD");
  const [installation, setInstallation] = useState("Home");
  const [recorder, setRecorder] = useState("DVR");
  const [storage, setStorage] = useState("1TB");
  const [customerName, setCustomerName] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [cableLength, setCableLength] = useState("50");

  const cameraCost = cameraCount * cameraPrices[cameraType];
  const recorderCost = recorderPrices[recorder];
  const storageCost = storagePrices[storage];
  const installationCost = cameraCount * 500;

  const total =
    cameraCost +
    recorderCost +
    storageCost +
    installationCost;

 const sendQuotation = () => {
  if (!customerName.trim() || !/^[6-9]\d{9}$/.test(mobile) || !address.trim()) {
    alert("Please enter your name, valid 10-digit mobile number and address.");
    return;
  }

  const message = `
Hello PR Security System!

CUSTOMER DETAILS
Name: ${customerName}
Mobile: ${mobile}
Address: ${address}

CCTV REQUIREMENTS
Camera Quantity: ${cameraCount}
Camera Type: ${cameraType}
Installation Location: ${installation}
Recorder: ${recorder}
Storage: ${storage}
Cable Length: ${cableLength} metres

COST BREAKDOWN
Camera Cost: ₹${cameraCost}
Recorder Cost: ₹${recorderCost}
Storage Cost: ₹${storageCost}
Installation Cost: ₹${installationCost}

Estimated Total: ₹${total}

Please contact me with the final quotation.
`;

  window.open(
    `https://wa.me/918591551921?text=${encodeURIComponent(message)}`,
    "_blank"
  );
};


const downloadQuotation = async () => {  if (

    !customerName.trim() ||
    !/^[6-9]\d{9}$/.test(mobile) ||
    !address.trim()
  ) {
    alert("Please enter your name, valid mobile number and address.");
    return;
  }

  const doc = new jsPDF();

  const quotationId = `PRSS-${Date.now().toString().slice(-8)}`;

  const quotationDate = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  
// Premium quotation header
const logoData = await loadLogo();

doc.setFillColor(16, 29, 51);
doc.rect(0, 0, 210, 53, "F");

// Red accent strip
doc.setFillColor(233, 66, 91);
doc.rect(0, 51, 210, 2, "F");

// Company logo
doc.addImage(logoData, "PNG", 15, 9, 32, 32);

// Company name
doc.setTextColor(255, 255, 255);
doc.setFont("helvetica", "bold");
doc.setFontSize(19);
doc.text("PR SECURITY SYSTEM", 53, 20);

// Company tagline
doc.setFont("helvetica", "normal");
doc.setFontSize(9);
doc.setTextColor(220, 228, 240);
doc.text(
  "CCTV Installation & Surveillance Solutions",
  53,
  28
);

// Quotation title
doc.setFont("helvetica", "bold");
doc.setFontSize(11);
doc.setTextColor(255, 255, 255);
doc.text("COST ESTIMATE / QUOTATION", 53, 40);

// Decorative label on right
doc.setFillColor(233, 66, 91);
doc.roundedRect(157, 36, 38, 9, 2, 2, "F");
doc.setFontSize(7);
doc.setTextColor(255, 255, 255);
doc.text("ESTIMATE", 176, 42, { align: "center" });


  
// Customer information panel
doc.setFillColor(245, 246, 248);
doc.roundedRect(15, 62, 180, 48, 3, 3, "F");

doc.setTextColor(16, 29, 51);
doc.setFont("helvetica", "bold");
doc.setFontSize(13);
doc.text("CUSTOMER DETAILS", 22, 72);

doc.setFont("helvetica", "normal");
doc.setFontSize(9);

doc.text(`Quotation ID: ${quotationId}`, 22, 82);
doc.text(`Date: ${quotationDate}`, 130, 82);

doc.text(`Customer: ${customerName}`, 22, 92);
doc.text(`Mobile: ${mobile}`, 130, 92);

const addressLines = doc.splitTextToSize(
  `Address: ${address}`,
  165
);

doc.text(addressLines, 22, 101);

const detailsStart = 120;

  

// CCTV requirements
doc.setTextColor(16, 29, 51);
doc.setFont("helvetica", "bold");
doc.setFontSize(13);
doc.text("CCTV REQUIREMENTS", 15, 120);

// Two-column requirements layout
const requirements = [
  `Camera Quantity: ${cameraCount}`,
  `Camera Type: ${cameraType}`,
  `Installation Location: ${installation}`,
  `Recording Device: ${recorder}`,
  `Storage: ${storage}`,
  `Cable Length: ${cableLength} metres`,
];

doc.setFont("helvetica", "normal");
doc.setFontSize(9);

requirements.forEach((item, index) => {
  const column = index % 2;
  const row = Math.floor(index / 2);

  const x = column === 0 ? 15 : 107;
  const y = 132 + row * 11;

  doc.setFillColor(248, 249, 251);
  doc.roundedRect(x, y - 6, 88, 9, 1, 1, "F");

  doc.setTextColor(50, 60, 75);
  doc.text(item, x + 3, y);
});

// Pricing table
const tableStart = 172;

doc.setFont("helvetica", "bold");
doc.setFontSize(13);
doc.setTextColor(16, 29, 51);
doc.text("ESTIMATED COST BREAKDOWN", 15, tableStart);

let y = tableStart + 12;

doc.setFillColor(16, 29, 51);
doc.roundedRect(15, y - 7, 180, 11, 2, 2, "F");

doc.setFontSize(9);
doc.setTextColor(255, 255, 255);
doc.text("DESCRIPTION", 21, y);
doc.text("AMOUNT (INR)", 190, y, { align: "right" });

const rows = [
  ["Cameras", cameraCost],
  [recorder, recorderCost],
  [`Hard Disk (${storage})`, storageCost],
  ["Installation", installationCost],
];

y += 11;

rows.forEach(([label, amount], index) => {
  if (index % 2 === 0) {
    doc.setFillColor(245, 246, 248);
    doc.rect(15, y - 6, 180, 9, "F");
  }

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(45, 55, 70);

  doc.text(String(label), 21, y);
  doc.text(
    `Rs. ${Number(amount).toLocaleString("en-IN")}`,
    190,
    y,
    { align: "right" }
  );

  y += 9;
});

// Highlighted total
y += 4;

doc.setFillColor(233, 66, 91);
doc.roundedRect(15, y - 6, 180, 20, 3, 3, "F");

doc.setFont("helvetica", "bold");
doc.setFontSize(12);
doc.setTextColor(255, 255, 255);

doc.text("ESTIMATED TOTAL", 22, y + 6);
doc.text(
  `Rs. ${total.toLocaleString("en-IN")}`,
  190,
  y + 6,
  { align: "right" }
);

// Disclaimer
y += 27;

doc.setFont("helvetica", "bold");
doc.setFontSize(8);
doc.setTextColor(16, 29, 51);
doc.text("IMPORTANT NOTE", 15, y);

doc.setFont("helvetica", "normal");
doc.setFontSize(7);
doc.setTextColor(100, 100, 100);

const disclaimer = doc.splitTextToSize(
  "This quotation uses temporary sample prices for demonstration only. Actual prices may vary depending on equipment, cable requirements and site inspection. This is not a final confirmed quotation.",
  180
);

doc.text(disclaimer, 15, y + 6);



// Professional company footer
doc.setFillColor(16, 29, 51);
doc.rect(0, 272, 210, 25, "F");

doc.setFont("helvetica", "bold");
doc.setFontSize(9);
doc.setTextColor(255, 255, 255);

doc.text(
  "PR SECURITY SYSTEM | Your Security Is Our Priority",
  105,
  279,
  { align: "center" }
);

doc.setFont("helvetica", "normal");
doc.setFontSize(8);

doc.text(
  "Phone: 8591551921",
  105,
  285,
  { align: "center" }
);

doc.text(
  "Email: rautparesh253@gmail.com",
  105,
  290,
  { align: "center" }
);

doc.text(
  "Thank you for considering our CCTV solutions!",
  105,
  295,
  { align: "center" }
);



// Save PDF
doc.save("PR-Security-System-Quotation.pdf");

}

  return (
    <section className="calculator-section">
      <div className="calculator-container">

        <div className="calculator-heading">
          <Calculator size={32} />
          <h1>CCTV Cost Calculator</h1>
          <p>
            Customize your CCTV requirements and
            calculate your estimated installation cost.
          </p>
        </div>

        <div className="calculator-card">

          <label>Number of Cameras</label>
          <select
            value={cameraCount}
            onChange={(e) =>
              setCameraCount(Number(e.target.value))
            }
          >
            {[2, 4, 6, 8, 12, 16].map((count) => (
              <option key={count} value={count}>
                {count} Cameras
              </option>
            ))}
          </select>

          <label>Camera Type</label>
          <select
            value={cameraType}
            onChange={(e) => setCameraType(e.target.value)}
          >
            <option value="HD">HD Camera</option>
            <option value="IP">IP Camera</option>
            <option value="Wi-Fi">Wi-Fi Camera</option>
          </select>

          <label>Installation Location</label>
          <select
            value={installation}
            onChange={(e) => setInstallation(e.target.value)}
          >
            <option value="Home">Home</option>
            <option value="Shop">Shop</option>
            <option value="Office">Office</option>
            <option value="Commercial">Commercial Property</option>
          </select>

          <label>Recording Device</label>
          <select
            value={recorder}
            onChange={(e) => setRecorder(e.target.value)}
          >
            <option value="DVR">DVR</option>
            <option value="NVR">NVR</option>
          </select>

          <label>Hard Disk Storage</label>
          <select
            value={storage}
            onChange={(e) => setStorage(e.target.value)}
          >
            <option value="500GB">500GB</option>
            <option value="1TB">1TB</option>
            <option value="2TB">2TB</option>
          </select>

          <div className="customer-details">
            <h3>Customer Details</h3>

            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />

            <label>Mobile Number</label>
            <input
              type="tel"
              placeholder="Enter 10-digit mobile number"
              value={mobile}
              maxLength={10}
              onChange={(e) =>
                setMobile(e.target.value.replace(/\D/g, ""))
              }
            />

            <label>Installation Address</label>
            <textarea
              placeholder="Enter your installation address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={3}
            />

            <label>Approximate Cable Length</label>
            <select
              value={cableLength}
              onChange={(e) => setCableLength(e.target.value)}
            >
              <option value="25">Up to 25 metres</option>
              <option value="50">Up to 50 metres</option>
              <option value="100">Up to 100 metres</option>
              <option value="150">Up to 150 metres</option>
              <option value="200">Above 150 metres</option>
            </select>
          </div>

          <div className="calculator-result">
            <h3>Estimated Cost Breakdown</h3>

            <p>
              Cameras ({cameraCount} × ₹{cameraPrices[cameraType].toLocaleString("en-IN")}):
              <strong> ₹{cameraCost.toLocaleString("en-IN")}</strong>
            </p>

            <p>
              {recorder}:
              <strong> ₹{recorderCost.toLocaleString("en-IN")}</strong>
            </p>

            <p>
              Hard Disk ({storage}):
              <strong> ₹{storageCost.toLocaleString("en-IN")}</strong>
            </p>

            <p>
              Installation:
              <strong> ₹{installationCost.toLocaleString("en-IN")}</strong>
            </p>

            <hr />

            <h2>
              Estimated Total: ₹{total.toLocaleString("en-IN")}
            </h2>

            <small>
              Sample pricing for demonstration only.
              Final quotation depends on site inspection,
              cable length, equipment and actual requirements.
            </small>
          </div>

          <button
            className="calculator-whatsapp"
            onClick={sendQuotation}
          >
            <MessageCircle size={18} />
            Get Quotation on WhatsApp
          </button>

          <button
            type="button"
            className="calculator-download"
            onClick={downloadQuotation}
          >
            Download PDF Quotation
          </button>

        </div>
      </div>
    </section>
  );
}

export default CostCalculator;
