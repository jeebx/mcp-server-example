import { createPublicClient, http } from "viem";
import { mainnet } from "viem/chains";

// 2. Set up your client with desired chain & transport.
const publicClient = createPublicClient({
  chain: mainnet,
  transport: http(),
});

export { publicClient };
