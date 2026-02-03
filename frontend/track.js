// Example task data (this would typically come from your Task Settings page)
const tasks = [
    { name: "Complete project report", priority: "High", status: "Completed" },
    { name: "Prepare for team meeting", priority: "Medium", status: "In Progress" },
    { name: "Organize files", priority: "Low", status: "On Hold" },
  ];
  
  
  // Function to display tasks with color-coded statuses
  function loadStatusTable() {
    const statusTableBody = document.querySelector("#statusTable tbody");
    statusTableBody.innerHTML = ""; // Clear existing rows
  
    tasks.forEach((task, index) => {
      const row = document.createElement("tr");
      let statusColor;
  
      // Determine color based on task status
      if (task.status === "Completed") {
        statusColor = "green"; // Green for Completed
      } else if (task.status === "In Progress") {
        statusColor = "yellow"; // Yellow for In Progress
      } else if (task.status === "On Hold") {
        statusColor = "red"; // Red for On Hold
      }
  
      row.innerHTML = `
        <td>${index + 1}</td>
        <td>${task.name}</td>
        <td>${task.priority}</td>
        <td style="color: ${statusColor}; font-weight: bold;">${task.status}</td>
      `;
      statusTableBody.appendChild(row);
    });
  }
  
  // Load tasks when the Track Status page loads
  document.addEventListener("DOMContentLoaded", loadStatusTable);
  