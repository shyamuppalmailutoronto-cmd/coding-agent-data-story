// Loads the cleaned data (coding-agent-benchmarks.csv) with D3 and draws the two charts.

const TEAL = "#1D9E75", PURPLE = "#7F77DD", GRAY = "#B4B2A9";
const tip = d3.select("#tip");
const showTip = (event, html) => tip.style("opacity", 1).html(html)
  .style("left", (event.pageX + 14) + "px").style("top", (event.pageY - 12) + "px");
const hideTip = () => tip.style("opacity", 0);
const tipHtml = d => `<b>${d.model}</b><br>${d.agent} · effort: ${d.effort}<br>` +
  `Average index: ${d.index}<br>FrontierCode ${d.fc} · Terminal-Bench ${d.tb} · SWE-Atlas ${d.swe}<br>` +
  `Cost per task: $${d.cost.toFixed(2)}`;

// ---- Data loading ----
d3.csv("coding-agent-benchmarks.csv?v=6", d => ({
  agent: d.agent,
  model: d.model,
  effort: d.effort || "default",
  index: +d.coding_agent_index,
  fc: +d.frontiercode_aa_2_0,
  tb: +d.terminal_bench_4_1,
  swe: +d.swe_atlas_qna_aa,
  cost: d.cost_per_task_usd === "" ? null : +d.cost_per_task_usd
})).then(all => {
  const data = all.filter(d => d.cost != null);   // agents with a public price
  drawScatter(data);
  drawTop5(data);
}).catch(err => {
  d3.select("main").insert("p", ":first-child").attr("class", "error")
    .text("Could not load the data (" + err.message + "). Open this page through the local server.");
});

// ---- D3 chart 1 (Rising Insights): cost per task vs. average index ----
function drawScatter(data) {
  const m = { top: 20, right: 30, bottom: 52, left: 60 };
  const W = 860, H = 440, w = W - m.left - m.right, h = H - m.top - m.bottom;
  const svg = d3.select("#viz-scatter").append("svg").attr("viewBox", `0 0 ${W} ${H}`);
  const g = svg.append("g").attr("transform", `translate(${m.left},${m.top})`);

  const x = d3.scaleLog().domain([0.15, 20]).range([0, w]);
  const y = d3.scaleLinear().domain([30, 65]).range([h, 0]);

  g.append("g").attr("class", "grid").call(d3.axisLeft(y).tickSize(-w).tickFormat(""));
  g.append("g").attr("class", "axis").attr("transform", `translate(0,${h})`)
    .call(d3.axisBottom(x).tickValues([0.25, 0.5, 1, 2, 5, 10, 20]).tickFormat(d => "$" + d));
  g.append("g").attr("class", "axis").call(d3.axisLeft(y));
  g.append("text").attr("class", "axis-label").attr("x", w / 2).attr("y", h + 44).attr("text-anchor", "middle")
    .text("Cost per task (USD, log scale) →");
  g.append("text").attr("class", "axis-label").attr("transform", "rotate(-90)")
    .attr("x", -h / 2).attr("y", -44).attr("text-anchor", "middle").text("Average index ↑");

  g.selectAll("circle").data(data).join("circle")
    .attr("cx", d => x(d.cost)).attr("cy", y(30)).attr("r", 8)
    .attr("fill", PURPLE).attr("fill-opacity", 0.85).attr("stroke", "#fff")
    .on("mousemove", (e, d) => showTip(e, tipHtml(d))).on("mouseleave", hideTip)
    .transition().duration(800).delay((d, i) => i * 40).attr("cy", d => y(d.index));
}

// ---- D3 chart 2 (Main Message): top 5 by average index, best highlighted ----
function drawTop5(data) {
  const top5 = data.slice().sort((a, b) => b.index - a.index || a.cost - b.cost).slice(0, 5);
  const best = top5[0];   // highest score; ties go to the cheaper model

  const m = { top: 30, right: 110, bottom: 20, left: 170 };
  const W = 860, rowH = 52, H = m.top + m.bottom + top5.length * rowH;
  const w = W - m.left - m.right;
  const svg = d3.select("#viz-top5").append("svg").attr("viewBox", `0 0 ${W} ${H}`);
  const g = svg.append("g").attr("transform", `translate(${m.left},${m.top})`);
  const x = d3.scaleLinear().domain([0, 65]).range([0, w]);
  const y = d3.scaleBand().domain(top5.map(d => d.model)).range([0, top5.length * rowH]).padding(0.35);

  g.append("text").attr("class", "axis-label").attr("x", 0).attr("y", -12).text("Average index");
  g.append("text").attr("class", "axis-label").attr("x", w + m.right - 10).attr("y", -12)
    .attr("text-anchor", "end").text("Cost per task");

  const row = g.selectAll("g.row").data(top5).join("g").attr("class", "row")
    .attr("transform", d => `translate(0,${y(d.model)})`)
    .on("mousemove", (e, d) => showTip(e, tipHtml(d))).on("mouseleave", hideTip);

  row.filter(d => d === best).append("rect")
    .attr("x", -m.left + 8).attr("y", -10).attr("width", W - 16).attr("height", y.bandwidth() + 20)
    .attr("rx", 8).attr("fill", "#E1F5EE").attr("stroke", TEAL);
  row.append("text").attr("x", -12).attr("y", y.bandwidth() / 2 + 5).attr("text-anchor", "end")
    .style("font-size", "14px").style("font-weight", d => d === best ? "bold" : "normal")
    .attr("fill", d => d === best ? "#085041" : "#2C2C2A").text(d => d.model);
  row.append("rect").attr("height", y.bandwidth()).attr("rx", 3)
    .attr("fill", d => d === best ? TEAL : GRAY).attr("width", 0)
    .transition().duration(800).attr("width", d => x(d.index));
  row.append("text").attr("x", d => x(d.index) + 8).attr("y", y.bandwidth() / 2 + 5)
    .style("font-size", "14px").style("font-weight", "bold")
    .attr("fill", d => d === best ? "#085041" : "#444441").text(d => d.index);
  row.append("text").attr("x", w + m.right - 10).attr("y", y.bandwidth() / 2 + 5).attr("text-anchor", "end")
    .style("font-size", "14px").style("font-weight", d => d === best ? "bold" : "normal")
    .attr("fill", d => d === best ? "#085041" : "#444441").text(d => "$" + d.cost.toFixed(2));

  const second = top5[1];
  d3.select("#best").html(
    `<b>Best model: ${best.model}</b>: the #1 score (${best.index}) at $${best.cost.toFixed(2)} per task, ` +
    `about ${Math.round(best.cost / second.cost * 100)}% of the price of #2 (${second.model}, $${second.cost.toFixed(2)}).`);
}
