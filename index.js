const userAddress = "0xC48dF47aa99AcD592iCdc972429153iFc58bfa1d";
const rpc = "https://ethereum-sepolia-rpc.publicnode.com";
 
const privateKey = "408cb6b92897658910e8028cd945747a19846f5aac8f8152677dbe02cb0ec913";  

const ethWrapper = document.getElementById('ethWrapper');
const ethBalance = document.getElementById('ethBalance');
const ethAccount = document.getElementById('ethAccount');
const ethSendTo = document.getElementById('ethSendTo');
const ethSendAmount = document.getElementById('ethSendAmount');
const ethSendButton = document.getElementById('ethSendButton'); // Додано цей рядок

const ethData = {
   provider: null,
   userAddress: null,
   chainId: null
}

// Ініціалізація асинхронної функції `prepareEthWrapper`, яка не повертає значення.
const prepareEthWrapper = async () => {
  // Встановлення вмісту тексту елемента `ethAccount` за допомогою адреси користувача з даних Ethereum.
  ethAccount.textContent = ethData.userAddress;
  // Отримання балансу Ethereum за адресою користувача асинхронно.
  const balance = await ethData.provider.getBalance(ethData.userAddress);
  // Форматування балансу для відображення в інтерфейсі користувача.
  const balanceForUI = ethers.utils.formatUnits(balance, 18);
  // Встановлення вмісту тексту елемента `ethBalance` з форматованим балансом Ethereum, округленим до шести знаків після коми.
  ethBalance.textContent = Number(balanceForUI).toFixed(6);
}


const onSendEth = async () => {
  console.log('onSendEth was called'); // Додайте цей рядок
  const sendToValue = ethSendTo.value; // Змінено на ethSendTo
  const sendAmountValue = ethers.utils.parseUnits(ethSendAmount.value, 18);
  const tx = await ethData.signer.sendTransaction({
    to: sendToValue,
    value: sendAmountValue
  });
  console.log("Hash:", tx.hash);
  const result = await tx.wait();

  // Додано цей рядок 
  console.log(`Sending ${ethSendAmount.value} ETH to ${sendToValue}`); 
  alert(`Sending ${ethSendAmount.value} ETH to ${sendToValue}`);
      // Оновлення балансу
   prepareEthWrapper();
}






const onConnect = async () => {
 console.log('onConnect');
 const provider = new ethers.providers.JsonRpcProvider(rpc);
 const signer = new ethers.Wallet(privateKey, provider);
 const network = await provider.getNetwork();
 ethData.provider = provider;
 ethData.signer = signer;
 ethData.userAddress = signer.address;
 ethData.chainId = network.chainId;
 console.log('Connected');

 prepareEthWrapper();
}
ethSendButton.addEventListener ('click',onSendEth); // Змінено на ethSendButton
onConnect ();
