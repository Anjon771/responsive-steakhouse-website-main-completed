{
  const $ = (id) => document.getElementById(id), day = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const t = new Date(); $("td").min = day(t); t.setDate(t.getDate() + 1); $("td").value = day(t);
  $("tf").onsubmit = (e) => {
    e.preventDefault(); const n = +$("tp").value, d = new Date($("td").value + "T12:00");
    $("tk").textContent = `Table for ${n}, ${d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })} at ${$("tt").value}. This is a demo, so no table was really booked.`;
  };
}
