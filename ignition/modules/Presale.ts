import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";
import { parseEther } from "viem";

const MAX_END_DATE : number = new Date(2025,1,1).getTime() / 1000;
// const ONE_GWEI: bigint = parseEther("0.001");

const PresaleModule = buildModule("PresaleModule", (m) => {

  const presale = m.contract("Presale", [BigInt(MAX_END_DATE)]);

  return { presale };
});

export default PresaleModule;
