let chart = null;

function calculate() {

  // 入力値
  const c = Number(document.getElementById("material").value);

  const initialTemp =
    Number(document.getElementById("initialTemp").value);

  const mass =
    Number(document.getElementById("mass").value);

  const power =
    Number(document.getElementById("power").value);

  const totalTime =
    Number(document.getElementById("time").value);


  // 最終的な温度上昇
  const deltaTemp =
    (power * totalTime) / (mass * c);

  const finalTemp =
    initialTemp + deltaTemp;


  // 熱量
  const heatEnergy =
    power * totalTime;


  // 結果表示
  document.getElementById("finalTemp").textContent =
    finalTemp.toFixed(2) + " ℃";

  document.getElementById("deltaTemp").textContent =
    deltaTemp.toFixed(2) + " ℃";

  document.getElementById("heatEnergy").textContent =
    heatEnergy.toFixed(0) + " J";


  // --------------------------------
  // 温度データ作成
  // --------------------------------

  const labels = [];
  const temperatures = [];

  for (let t = 0; t <= totalTime; t += 10) {

    const temperature =
      initialTemp +
      (power * t) / (mass * c);

    labels.push(t);
    temperatures.push(Number(temperature.toFixed(2)));
  }


  // 最後の時間が10秒刻みでない場合
  if (totalTime % 10 !== 0) {

    const temperature =
      initialTemp +
      (power * totalTime) / (mass * c);

    labels.push(totalTime);
    temperatures.push(Number(temperature.toFixed(2)));
  }


  // --------------------------------
  // グラフ
  // --------------------------------

  const ctx =
    document.getElementById("temperatureChart");

  if (chart) {
    chart.destroy();
  }

  chart = new Chart(ctx, {

    type: "line",

    data: {

      labels: labels,

      datasets: [{

        label: "温度（℃）",

        data: temperatures,

        tension: 0.2,

        borderWidth: 3,

        pointRadius: 3

      }]

    },

    options: {

      responsive: true,

      scales: {

        x: {
          title: {
            display: true,
            text: "時間（秒）"
          }
        },

        y: {
          title: {
            display: true,
            text: "温度（℃）"
          }
        }

      }

    }

  });


  // --------------------------------
  // 温度表
  // --------------------------------

  const table =
    document.getElementById("temperatureTable");

  table.innerHTML = "";

  for (let i = 0; i < labels.length; i++) {

    const row =
      document.createElement("tr");

    row.innerHTML = `
      <td>${labels[i]} 秒</td>
      <td>${temperatures[i]} ℃</td>
      <td>${(temperatures[i] - initialTemp).toFixed(2)} ℃</td>
    `;

    table.appendChild(row);
  }


  // --------------------------------
  // 計算式
  // --------------------------------

  document.getElementById("formula").innerHTML = `

    <p><strong>① 熱量を求める</strong></p>

    <p class="formula-main">
      Q = Pt
    </p>

    <p>
      Q = ${power} × ${totalTime}
      = <strong>${heatEnergy.toFixed(2)} J</strong>
    </p>


    <p><strong>② 温度上昇を求める</strong></p>

    <p class="formula-main">
      Q = mcΔT
    </p>

    <p>
      ΔT = Q ÷ (mc)
    </p>

    <p>
      ΔT =
      ${heatEnergy.toFixed(2)}
      ÷
      (${mass} × ${c})
      =
      <strong>${deltaTemp.toFixed(2)} ℃</strong>
    </p>


    <p><strong>③ 最終温度</strong></p>

    <p class="formula-main">
      T = T₀ + ΔT
    </p>

    <p>
      T =
      ${initialTemp}
      +
      ${deltaTemp.toFixed(2)}
      =
      <strong>${finalTemp.toFixed(2)} ℃</strong>
    </p>

  `;

}