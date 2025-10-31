import os from "os";

/**
 * Gets all local network IP addresses
 * @returns Array of IP addresses
 */
export function getLocalIPAddresses(): string[] {
  const interfaces = os.networkInterfaces();
  const addresses: string[] = [];

  for (const interfaceName in interfaces) {
    const networkInterface = interfaces[interfaceName];
    if (!networkInterface) continue;

    for (const net of networkInterface) {
      // Skip internal (localhost) and non-IPv4 addresses
      if (net.family === "IPv4" && !net.internal) {
        addresses.push(net.address);
      }
    }
  }

  return addresses;
}

/**
 * Displays server connection information
 * @param port Server port number
 */
export function displayConnectionInfo(port: number): void {
  const localIPs = getLocalIPAddresses();

  console.log("CHAT SERVICE BACKEND - SERVER STARTED");

  console.log(`Port: ${port}\n`);
  console.log("Connection URLs:");
  console.log(`Local:           http://localhost:${port}`);
  console.log(`Local (127.0.0.1): http://127.0.0.1:${port}`);

  if (localIPs.length > 0) {
    console.log("\nNetwork Access (Share these with other PCs on same WiFi):");
    localIPs.forEach((ip) => {
      console.log(`➜  http://${ip}:${port}`);
    });
  } else {
    console.log("\nNo network interfaces found");
    console.log("Make sure you're connected to WiFi");
  }
}
