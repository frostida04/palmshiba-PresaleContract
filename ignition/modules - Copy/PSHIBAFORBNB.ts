import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";
import { parseEther } from "viem";

const MAX_END_DATE : number = new Date(2025,1,1).getTime() / 1000;
// const ONE_GWEI: bigint = parseEther("0.001");

const PSHIBAForBNB = buildModule("PSHIBAForBNB", (m) => {

  const pshiba = m.contract("PSHIBAForBnb");

  return { pshiba };
});

export default PSHIBAForBNB;
