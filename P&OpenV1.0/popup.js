let isActive = false;

document.getElementById("toggleBtn").addEventListener("click", async () => {
  isActive = !isActive;

  const btn = document.getElementById("toggleBtn");
  btn.textContent = isActive ? "غیرفعال کن" : "فعال کن";

  if (isActive) {
    // اجرای کد دلخواه در صفحه فعلی
    chrome.scripting.executeScript({
      target: { tabId: (await chrome.tabs.query({ active: true, currentWindow: true }))[0].id },
      func: runCustomCode
    });
  }
});

// کدی که قراره در صفحه اجرا بشه
function runCustomCode() {
  try {
    function extractPositionData() {
      const rows = document.querySelectorAll("tbody.position__table__content > tr");
      const data = [];

      rows.forEach(row => {
        const cells = row.querySelectorAll("td");

        // Contract Info
        const symbolEl = row.querySelector(".contract-item-symbol");
        const direction = row.querySelector(".symbol")?.classList.contains("Buy") ? "Buy" : "Sell";
        const perpTag = row.querySelector(".contract-item-symbol")?.textContent.trim();
        const contract = `${perpTag || ''}`;

        // Position Data
        const size = cells[1]?.querySelector(".size")?.textContent.trim();
        const entryPrice = cells[2]?.querySelector("span")?.textContent.trim();
        const markPrice = cells[3]?.textContent.trim();
        const liqPrice = cells[5]?.querySelector(".liqPrice")?.textContent.trim();
        const margin = cells[6]?.querySelector("span")?.textContent.trim();
        const pnl = cells[7]?.querySelector("span")?.textContent.trim();
        const realizedPnl = cells[8]?.querySelector(".realisePnl .long span")?.textContent.trim();
        const fundingFee = cells[9]?.querySelector("span")?.textContent.trim();

        // TP / SL Extraction
        let takeProfit = null;
        let stopLoss = null;

        const tpSlCell = cells[10]; // TD containing TP and SL
        if (tpSlCell) {
          const tpEl = tpSlCell.querySelector(".position-tpsl__detail .long");
          const slEl = tpSlCell.querySelector(".position-tpsl__detail .short");

          takeProfit = tpEl ? tpEl.textContent.trim() : null;
          stopLoss = slEl ? slEl.textContent.trim() : null;
        }

        data.push({
          Contract: contract,
          Direction: direction,
          Size: size,
          EntryPrice: entryPrice,
          MarkPrice: markPrice,
          LiquidationPrice: liqPrice,
          Margin: margin,
          PnL: pnl,
          RealizedPnL: realizedPnl,
          FundingFee: fundingFee,
          TP: takeProfit,
          SL: stopLoss
        });
      });

      return JSON.stringify(data, null, 4);
    }

    console.log("Extracting Position Data...");
    console.log(extractPositionData());

  } catch (error) {
    console.error("خطا در extractPositionData:", error.message);
  }

  try {
    function extractTableData() {
      const rows = document.querySelectorAll('tbody.position__table__content > tr');
      const result = [];

      rows.forEach(row => {
        const cells = Array.from(row.querySelectorAll('td'));

        const data = {
          symbol: cells[0]?.querySelector('span.integral-symbol')?.innerText.replace(/\s+/g, ' ').trim(),
          market: cells[1]?.textContent.trim(),
          orderType: cells[2]?.textContent.trim(),
          side: cells[3]?.querySelector('span.integral-buy-order')?.textContent.trim(),
          price: cells[4]?.querySelector('.integral-flex-align-center span')?.textContent.trim(),
          amount: cells[5]?.querySelector('.integral-flex-align-center span')?.textContent.trim().replace(/\s+/g, ' '),
          value: cells[6]?.textContent.trim(),
          tp: cells[7]?.querySelector('.takeProfit-span')?.textContent.trim() || null,
          sl: cells[7]?.querySelector('.stopLoss-span')?.textContent.trim() || null,
          status: cells[8]?.textContent.trim(), // Open Long
          time: cells[9]?.textContent.trim(),
          orderId: cells[10]?.textContent.trim(),
          reduceOnly: cells[11]?.textContent.trim(),
          controls: 'Cancel'
        };

        result.push(data);
      });

      return JSON.stringify(result, null, 2);
    }

    console.log("Extracting Table Data...");
    console.log(extractTableData());
    //const dataOpenString = extractTableData(); // اینجا خروجی JSON String هست
    //console.log(dataOpenString);
    
    // تبدیل JSON string به object
    //const dataPosition = JSON.parse(dataPositionString);
    // فرض می‌کنیم dataOpen یک OBJECT هست (نه array)
    
  } catch (error) {
    console.error("خطا در extractTableData:", error.message);
  }
const dataPositionString = extractPositionData(); 
const dataOpen = JSON.parse(dataPositionString);

// dataOpen یک آرایه است، پس باید روی هر آیتمش عمل کنیم
dataOpen.forEach(item => {
  if (item.Contract === "") {
    console.log("قرارداد خالی است! عملیات خاص انجام شود.");
    // کد خاص برای حالت خالی
  } else if (item.Contract) {
    console.log("قرارداد پر است:", item.Contract);
    // کد خاص برای حالت پُر
  }
});

}