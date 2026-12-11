import assert, { deepStrictEqual } from "node:assert";

function busiestServers(
  k: number,
  arrival: number[],
  load: number[],
): number[] {
  const servers = Array.from({ length: k }).map(() => 0);
  const serversLoad: number[][] = Array.from({ length: servers.length }).map(
    () => [],
  );

  for (let requestIndex = 0; requestIndex < arrival.length; requestIndex++) {
    const serverIndex = requestIndex % servers.length;
    if (servers[serverIndex]! <= arrival[requestIndex]!) {
      servers[serverIndex] = arrival[requestIndex]! + load[requestIndex]!;
      serversLoad[serverIndex]!.push(load[requestIndex]!);
    } else {
      let increment = 1;
      while ((serverIndex + increment) % servers.length !== serverIndex) {
        let _serverIndex = (serverIndex + increment) % servers.length;
        if (servers[_serverIndex]! <= arrival[requestIndex]!) {
          servers[_serverIndex] = arrival[requestIndex]! + load[requestIndex]!;
          serversLoad[_serverIndex]!.push(load[requestIndex]!);
          break;
        }
        increment += 1;
      }
    }

    // console.log({ requestIndex, serverIndex, servers, serversLoad });
  }

  let busiestServers: number[] = [];
  let max = -1;
  for (let i = 0; i < servers.length; i++) {
    if (serversLoad[i]!.length > max) {
      busiestServers = [i];
      max = serversLoad[i]!.length;
    } else if (serversLoad[i]!.length === max) {
      busiestServers.push(i);
    }
  }

  return busiestServers;
}

const testCases: [number, number[], number[], number[]][] = [
  [3, [1, 2, 3, 4, 5], [5, 2, 3, 3, 3], [1]],
  [3, [1, 2, 3, 4, 8, 9, 10], [5, 2, 10, 3, 1, 2, 2], [1]],
  [2, [1, 4, 5, 7], [3, 2, 7, 8], [0, 1]],
];

for (let i = 0; i < testCases.length; i++) {
  const [k, arrival, load, answer] = testCases[i]!;
  // console.log(`\nRunning ${i + 1}/${testCases.length} test cases...`);
  deepStrictEqual(busiestServers(k, arrival, load), answer);
}
