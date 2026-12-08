import assert, { deepStrictEqual } from "node:assert";

function busiestServers(
  k: number,
  arrival: number[],
  load: number[],
): number[] {
  const servers = Array.from({ length: k }).map(() => 0);
  const serversLoad = Array.from({ length: servers.length }).map(() => 0);

  for (let requestIndex = 0; requestIndex < arrival.length; requestIndex++) {
    const serverIndex = requestIndex % servers.length;
    if (servers[serverIndex]! <= requestIndex) {
      servers[serverIndex] = requestIndex + load[requestIndex]!;
      serversLoad[serverIndex]! += 1;
      // console.log({ requestIndex, serverIndex, servers, serversLoad });
    } else {
      let increment = 1;
      while ((serverIndex + increment) % servers.length !== serverIndex) {
        let _serverIndex = (serverIndex + increment) % servers.length;
        if (servers[_serverIndex]! < requestIndex) {
          servers[_serverIndex] = requestIndex + load[requestIndex]!;
          serversLoad[_serverIndex]! += 1;
          break;
        }
        increment += 1;
      }
    }
  }

  let busiestServers: number[] = [];
  let max = -1;
  for (let i = 0; i < servers.length; i++) {
    if (serversLoad[i]! > max) {
      busiestServers = [i];
      max = serversLoad[i]!;
    } else if (serversLoad[i] === max) {
      busiestServers.push(i);
    }
  }

  return busiestServers;
}

const k = 3;
const arrival = [1, 2, 3, 4, 8, 9, 10];
const load = [5, 2, 10, 3, 1, 2, 2];
const answer = [1];
deepStrictEqual(busiestServers(k, arrival, load), answer);
