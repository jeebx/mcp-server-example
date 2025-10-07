import { publicClient } from "../config/network.js";
import { formatEther } from "viem";

export const getBalance = async (address: string) => {
  const balance = await publicClient.getBalance({
    address: address as `0x${string}`,
  });
  return formatEther(balance);
};
