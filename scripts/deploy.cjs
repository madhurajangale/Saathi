const hre = require("hardhat");

async function main() {
  console.log("🚀 Starting deployment...\n");
  
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with:", deployer.address);
  
  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("Balance:", hre.ethers.formatEther(balance), "ETH\n");
  
  // Deploy TrustScore
  console.log("📝 Deploying TrustScore...");
  const TrustScore = await hre.ethers.getContractFactory("TrustScore");
  const trustScore = await TrustScore.deploy();
  await trustScore.waitForDeployment();
  
  const trustScoreAddress = await trustScore.getAddress();
  console.log("✅ TrustScore:", trustScoreAddress);
  
  // Deploy LendingPool
  console.log("\n📝 Deploying LendingPool...");
  const LendingPool = await hre.ethers.getContractFactory("LendingPool");
  const lendingPool = await LendingPool.deploy(trustScoreAddress);
  await lendingPool.waitForDeployment();
  
  const lendingPoolAddress = await lendingPool.getAddress();
  console.log("✅ LendingPool:", lendingPoolAddress);
  
  console.log("\n" + "=".repeat(60));
  console.log("🎉 DEPLOYMENT COMPLETE!");
  console.log("=".repeat(60));
  console.log("\nSAVE THESE ADDRESSES:\n");
  console.log("TrustScore:", trustScoreAddress);
  console.log("LendingPool:", lendingPoolAddress);
  console.log("\nView on Etherscan:");
  console.log("https://sepolia.etherscan.io/address/" + trustScoreAddress);
  console.log("https://sepolia.etherscan.io/address/" + lendingPoolAddress);
  console.log("=".repeat(60));
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });