// Simulación de datos que vendrían de la API de Kubernetes
const mockPods = [
  { name: "frontend-5f7d8c7f8f-kx2p9", namespace: "default", status: "Running" },
  { name: "backend-7489b6d4c9-ljs92", namespace: "default", status: "Running" },
  { name: "db-0", namespace: "databases", status: "Pending" },
  { name: "cache-1", namespace: "databases", status: "CrashLoopBackOff" }
];

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("loadPods");
  const tableBody = document.querySelector("#podsTable tbody");

  btn.addEventListener("click", () => {
    // Limpiar tabla antes de cargar
    tableBody.innerHTML = "";

    // Insertar filas
    mockPods.forEach(pod => {
      const row = document.createElement("tr");

      const nameCell = document.createElement("td");
      nameCell.textContent = pod.name;

      const nsCell = document.createElement("td");
      nsCell.textContent = pod.namespace;

      const statusCell = document.createElement("td");
      statusCell.textContent = pod.status;

      // Colorear estado
      if (pod.status === "Running") {
        statusCell.style.color = "green";
      } else if (pod.status === "Pending") {
        statusCell.style.color = "orange";
      } else {
        statusCell.style.color = "red";
      }

      row.appendChild(nameCell);
      row.appendChild(nsCell);
      row.appendChild(statusCell);

      tableBody.appendChild(row);
    });
  });
});