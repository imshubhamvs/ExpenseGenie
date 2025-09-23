import React, { useState } from "react";
import "../styles/uploadBill.css";

const UploadBill = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [bill, setBill] = useState(null); // store full bill data
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleUpload = async () => {
    if (!file) return alert("Please select a bill image first!");

    setLoading(true);
    const formData = new FormData();
    formData.append("bill", file);

    try {
      const response = await fetch(
        `${process.env.REACT_APP_SERVER_URL}/api/ocr/upload-bill`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();
      setBill(data || null);
      if (!data.items || data.items.length === 0) {
        alert(
          "No items found in the bill. Please check the image quality or try a different bill."
        );
      }
    } catch (err) {
      console.error(err);
      alert("Failed to process bill");
      setBill(null); // reset bill on failure
    } finally {
      setLoading(false);
    }
  };

  const handleItemChange = (index, field, value) => {
    if (!bill || !bill.items) return;
    const updatedItems = [...bill.items];
    updatedItems[index][field] = value;
    setBill({ ...bill, items: updatedItems });
  };

  const saveAsOneTransaction = async () => {
    if (!bill) return;

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `${process.env.REACT_APP_SERVER_URL}/api/transactions`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            type: "expense",
            counterparty: bill.store,
            amount: bill.total,
            category: "Bills",
            description: `Bill No ${bill.bill_no}`,
            transaction_date: bill.date,
          }),
        }
      );

      const data = await response.json();
      if (response.ok) {
        alert("✅ Bill saved as one transaction!");
      } else {
        alert(`❌ Error: ${data.message}`);
      }
    } catch (err) {
      console.error(err);
      alert("Server error while saving transaction.");
    }
  };

  const saveAsSeparateTransactions = async () => {
    if (!bill || !bill.items) return;

    const transactions = bill.items
      .filter((item) => item.total_price > 0)
      .map((item) => ({
        type: "expense",
        counterparty: bill.store,
        amount: item.total_price,
        category: "Bills", // Or map categories dynamically
        description: item.name,
        transaction_date: bill.date,
      }));

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${process.env.REACT_APP_SERVER_URL}/api/transactions/add-multiple`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({ transactions }),
        }
      );

      const data = await response.json();
      if (response.ok) {
        alert("✅ Saved all items as separate transactions!");
      } else {
        alert(`❌ Error: ${data.message}`);
      }
    } catch (err) {
      console.error(err);
      alert("Server error while saving multiple transactions.");
    }
  };

  return (
    <div className="upload-container">
      <h2 className="upload-title">Upload Bill</h2>

      {/* File Upload */}
      <div className="upload-controls">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="file-input"
        />
        <button onClick={handleUpload} className="btn btn-primary">
          Upload & Extract
        </button>
      </div>

      {/* Loading State */}
      {/* {loading && <p className="loading-text">Processing... Please wait ⏳</p>} */}
      {/* Show preview + scanning animation */}
      {preview && loading && (
        <div className="scan-wrapper">
          <p className="scan-text">🔍 Scanning your bill...</p>
          <div className="scan-frame">
            <img src={preview} alt="Uploaded Bill" className="bill-preview" />
            <div className="scan-line"></div>
          </div>
        </div>
      )}

      {/* Bill Info + Items */}
      {!loading && bill && (
        <div className="bill-container">
          {/* Bill Header */}
          <div className="bill-header">
            <p>
              <strong>Store:</strong> {bill.store}
            </p>
            <p>
              <strong>Bill No:</strong> {bill.bill_no}
            </p>
            <p>
              <strong>Date:</strong> {bill.date}
            </p>
          </div>

          {/* Items Table */}
          <div className="table-wrapper">
            <table className="transactions-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Unit Price</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {bill.items && bill.items.length > 0 ? (
                  bill.items.map((item, index) => (
                    <tr key={index}>
                      <td>
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) =>
                            handleItemChange(index, "name", e.target.value)
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) =>
                            handleItemChange(index, "quantity", e.target.value)
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={item.unit_price}
                          onChange={(e) =>
                            handleItemChange(index, "unit_price", e.target.value)
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={item.total_price}
                          onChange={(e) =>
                            handleItemChange(index, "total_price", e.target.value)
                          }
                        />
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" style={{ textAlign: "center" }}>
                      No items found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Bill Footer */}
          <div className="bill-footer">
            <p>
              <strong>Total:</strong> {bill.total}
            </p>
          </div>

          {/* Save Buttons */}
          <div className="save-buttons">
            <button onClick={saveAsOneTransaction} className="btn btn-success">
              Save as One Transaction
            </button>

            <button
              onClick={saveAsSeparateTransactions}
              className="btn btn-secondary"
            >
              Save Each Item Separately
            </button>
          </div>
        </div>
      )}

      {/* Optionally handle case when bill is null and not loading */}
      {!loading && !bill && (
        <p style={{ marginTop: "1rem", textAlign: "center", color: "#666" }}>
          Please upload a bill image to extract data.
        </p>
      )}
    </div>
  );
};

export default UploadBill;
