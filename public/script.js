async function refreshPodInfo() {
  try {
    const response = await fetch("/api/info", {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch Pod information");
    }

    const data = await response.json();

    document.getElementById("status").textContent = data.status;

    document.getElementById("podName").textContent = data.podName;

    document.getElementById("podIP").textContent = data.podIP;

    document.getElementById("version").textContent = data.version;

    document.getElementById("requestCount").textContent = data.requestCount;

    document.getElementById("timestamp").textContent = data.timestamp;
  } catch (error) {
    document.getElementById("status").textContent = "Application Unavailable";

    console.error(error);
  }
}

// Run when the page loads
refreshPodInfo();

// Automatically refresh every 2 seconds
setInterval(refreshPodInfo, 2000);
