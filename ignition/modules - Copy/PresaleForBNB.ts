import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";
import { parseEther } from "viem";

const MAX_END_DATE : number = new Date(2025,1,1).getTime() / 1000;
// const ONE_GWEI: bigint = parseEther("0.001");

const PresaleForBNBModule = buildModule("PresaleForBNBModule", (m) => {

  const presale = m.contract("PresaleForBnb", [BigInt(MAX_END_DATE)]);

  return { presale };
});

export default PresaleForBNBModule;
