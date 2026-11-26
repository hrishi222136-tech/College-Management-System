/* ===== DATA (demo records) ===== */
// Demo seed data (stored in LocalStorage on first load)
const SEED = (() => {
  const N = [
    "Hrishi Kumar Prajapati",
    "Priya Verma",
    "Rohan Gupta",
    "Sneha Singh",
    "Vikram Yadav",
    "Ananya Mishra",
    "Karan Patel",
    "Neha Tiwari",
    "Arjun Reddy",
    "Isha Kapoor",
  ];
  const C = [
    "BCA",
    "BCA",
    "BBA",
    "BCA",
    "B.Sc IT",
    "BCA",
    "BBA",
    "B.Sc IT",
    "BCA",
    "BBA",
  ];
  const students = N.map((n, i) => ({
    id: "S" + (101 + i),
    name: n,
    course: C[i],
    sem: String(1 + (i % 6)),
    email: n.split(" ")[0].toLowerCase() + "@unskills.edu",
    phone: "98765000" + (10 + i),
    address: "Lucknow, UP",
    status: i == 8 ? "Inactive" : "Active",
  }));
  const teachers = [
    ["Mr. Ankit Vishwakarma", "Data Structures", "Computer Science"],
    ["Sandeep Sir", "Web Technologies", "Computer Science"],
    ["Dr. Sunita Rao", "Business Management", "Management"],
    ["Akhil Sir", "Database Systems", "Computer Science"],
    ["Prof. Kavita Nair", "Mathematics", "Science"],
  ].map((t, i) => ({
    id: "T0" + (i + 1),
    name: t[0],
    subject: t[1],
    dept: t[2],
    email: "teacher" + (i + 1) + "@unskills.edu",
    phone: "91234500" + (10 + i),
  }));
  const courses = [
    ["BCA", "3 Years", 120, "Mr. Ankit Vishwakarma"],
    ["BBA", "3 Years", 90, "Dr. Sunita Rao"],
    ["B.Sc IT", "3 Years", 60, "Akhil Sir"],
  ].map((c, i) => ({
    id: "C0" + (i + 1),
    name: c[0],
    duration: c[1],
    seats: c[2],
    hod: c[3],
  }));
  const timetable = [
    [
      "Monday",
      "09:00 - 10:00",
      "Data Structures",
      "Mr. Ankit Vishwakarma",
      "Lab 1",
      "BCA",
    ],
    [
      "Monday",
      "10:00 - 11:00",
      "Web Technologies",
      "Sandeep Sir",
      "Room 204",
      "BCA",
    ],
    [
      "Tuesday",
      "09:00 - 10:00",
      "Database Systems",
      "Akhil Sir",
      "Room 101",
      "BCA",
    ],
    [
      "Wednesday",
      "11:00 - 12:00",
      "Mathematics",
      "Prof. Kavita Nair",
      "Room 105",
      "BCA",
    ],
    [
      "Thursday",
      "10:00 - 11:00",
      "Web Technologies",
      "Sandeep Sir",
      "Lab 2",
      "B.Sc IT",
    ],
    [
      "Friday",
      "09:00 - 10:00",
      "Business Management",
      "Dr. Sunita Rao",
      "Room 302",
      "BBA",
    ],
    [
      "Tuesday",
      "12:00 - 01:00",
      "Business Management",
      "Dr. Sunita Rao",
      "Room 302",
      "BBA",
    ],
  ].map((t, i) => ({
    id: "TT" + (i + 1),
    day: t[0],
    time: t[1],
    subject: t[2],
    teacher: t[3],
    room: t[4],
    course: t[5],
  }));
  const results = [];
  students.forEach((s, i) =>
    ["Data Structures", "Mathematics"].forEach((sub, k) =>
      results.push({
        id: "R" + (results.length + 1),
        student: s.id,
        exam: "Mid-Term",
        subject: sub,
        marks: 55 + ((i * 13 + k * 7) % 40),
        max: 100,
      }),
    ),
  );
  const fees = students.map((s, i) => {
    const p = i % 3 == 0 ? 45000 : i % 3 == 1 ? 25000 : 0;
    return {
      id: "F" + (i + 1),
      student: s.id,
      amount: 45000,
      paid: p,
      due: "2026-12-15",
      status: p == 45000 ? "Paid" : p ? "Partial" : "Pending",
    };
  });
  const notices = [
    [
      "Mid-Term Exams Begin",
      "Mid-term examinations start from 5th December. Check the timetable.",
      "Students",
    ],
    [
      "Annual Tech Fest",
      "UNSKILLS TechFest 2026 registrations are open for all students.",
      "All",
    ],
    [
      "Fee Payment Reminder",
      "Last date for semester fee payment is 15th December.",
      "Students",
    ],
    [
      "Faculty Meeting",
      "All faculty members to attend the meeting at 3 PM in the seminar hall.",
      "Teachers",
    ],
  ].map((n, i) => ({
    id: "N" + (i + 1),
    title: n[0],
    body: n[1],
    date: "2026-11-" + (20 + i),
    audience: n[2],
  }));
  const attendance = {};
  [...Array(10)].forEach((_, j) => {
    const d = new Date();
    d.setDate(d.getDate() - j - 1);
    const k = d.toISOString().slice(0, 10);
    attendance[k] = {};
    students.forEach(
      (s, i) =>
        (attendance[k][s.id] =
          (i * 7 + j * 3) % 10 < (i % 4 == 0 && i > 0 ? 6 : 8) ? "P" : "A"),
    );
  });
  const log = [
    { m: "System initialised with demo data", t: new Date().toLocaleString() },
  ];
  return {
    students,
    teachers,
    courses,
    timetable,
    results,
    fees,
    notices,
    attendance,
    log,
  };
})();

/* ===== APP LOGIC ===== */
(() => {
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const mem = {};
  const store = {
    get(k) {
      let r = null;
      try {
        r = JSON.parse(localStorage.getItem("scms2_" + k));
      } catch {}
      return r ?? mem[k] ?? null;
    },
    set(k, v) {
      mem[k] = v;
      try {
        localStorage.setItem("scms2_" + k, JSON.stringify(v));
      } catch {}
    },
  };
  const DB = {
    get(k) {
      let v = store.get(k);
      if (v === null) {
        v = structuredClone(SEED[k]);
        store.set(k, v);
      }
      return v;
    },
    set: (k, v) => store.set(k, v),
  };
  if (!location.hash) {
    try {
      localStorage.removeItem("scms2_session");
    } catch {}
    delete mem.session;
  }
  const S = store.get("session"),
    page = [
      "admin",
      "student",
      "students",
      "teachers",
      "courses",
      "attendance",
      "timetable",
      "results",
      "fees",
      "notices",
      "profile",
    ].includes(location.hash.slice(1))
      ? location.hash.slice(1)
      : "login",
    app = $("#app");
  document.body.dataset.page = page;
  addEventListener("hashchange", () => location.reload());
  const today = new Date().toISOString().slice(0, 10);
  const toast = (m) => {
    const t = document.createElement("div");
    t.className = "toast";
    t.textContent = m;
    document.body.append(t);
    setTimeout(() => t.remove(), 2400);
  };
  const log = (m) => {
    const l = DB.get("log");
    l.unshift({ m, t: new Date().toLocaleString() });
    DB.set("log", l.slice(0, 12));
  };
  const names = () =>
    Object.fromEntries(DB.get("students").map((s) => [s.id, s.name]));
  const tbl = (h, r) =>
    `<div class="tw"><table><thead><tr>${h.map((x) => `<th>${x}</th>`).join("")}</tr></thead><tbody>${r.map((x) => `<tr>${x.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("") || `<tr><td class="empty" colspan="${h.length}">No records found</td></tr>`}</tbody></table></div>`;
  const attPct = (id) => {
    let p = 0,
      t = 0;
    Object.values(DB.get("attendance")).forEach((d) => {
      if (d[id]) {
        t++;
        d[id] == "P" && p++;
      }
    });
    return t ? Math.round((p / t) * 100) : 0;
  };

  function modal(title, body, ok) {
    const o = document.createElement("div");
    o.className = "overlay";
    o.innerHTML = `<form class="modal glass"><h3>${title}</h3>${body}<div class="row end"><button type="button" class="btn ghost" data-x>Cancel</button><button class="btn">Save</button></div></form>`;
    document.body.append(o);
    $("[data-x]", o).onclick = () => o.remove();
    $("form", o).onsubmit = (e) => {
      e.preventDefault();
      ok(Object.fromEntries(new FormData(e.target)));
      o.remove();
    };
  }

  const field = (f, v = "") => {
    const o = typeof f.o == "function" ? f.o() : f.o || [];
    const i =
      f.t == "select"
        ? `<select name="${f.k}">${o
            .map((x) => {
              const [a, b] = [].concat(x);
              return `<option value="${esc(a)}" ${a == v ? "selected" : ""}>${esc(b ?? a)}</option>`;
            })
            .join("")}</select>`
        : f.t == "textarea"
          ? `<textarea name="${f.k}" required>${esc(v)}</textarea>`
          : `<input name="${f.k}" type="${f.t || "text"}" value="${esc(v)}" required ${f.t == "number" ? 'min="0"' : ""}>`;
    return `<label>${f.l}${i}</label>`;
  };

  // Reusable CRUD table: search, filter, add, edit, delete
  function crud(key, c) {
    const ro = c.ro || S.role !== "admin",
      F = c.fields,
      fmt = c.fmt || {};
    const cell = (f, v) => {
      const t = esc(fmt[f.k] ? fmt[f.k](v) : v);
      return f.k == "status"
        ? `<span class="badge ${String(v).toLowerCase()}">${t}</span>`
        : t;
    };
    $("#main").innerHTML =
      `<div class="bar"><input id="q" placeholder="🔍 Search ${c.title}…">${
        c.filter
          ? `<select id="f"><option value="">All ${c.filter.l}</option>${c.filter
              .o()
              .map((o) => `<option>${esc(o)}</option>`)
              .join("")}</select>`
          : ""
      }${ro ? "" : `<button class="btn" id="add">＋ Add ${c.one}</button>`}</div><div class="card glass tw"><table><thead><tr>${F.map((f) => `<th>${f.l}</th>`).join("")}${ro ? "" : "<th>Actions</th>"}</tr></thead><tbody id="tb"></tbody></table></div>`;
    const draw = () => {
      let d = DB.get(key);
      if (c.scope) d = d.filter(c.scope);
      const q = $("#q").value.toLowerCase(),
        fv = $("#f")?.value;
      d = d.filter(
        (r) =>
          F.map((f) => (fmt[f.k] ? fmt[f.k](r[f.k]) : r[f.k]))
            .join(" ")
            .toLowerCase()
            .includes(q) &&
          (!fv || r[c.filter.k] == fv),
      );
      $("#tb").innerHTML =
        d
          .map(
            (r) =>
              `<tr>${F.map((f) => `<td>${cell(f, r[f.k])}</td>`).join("")}${ro ? "" : `<td class="act"><button class="ic" data-e="${r.id}">✏️</button><button class="ic" data-d="${r.id}">🗑️</button></td>`}</tr>`,
          )
          .join("") ||
        `<tr><td class="empty" colspan="12">No records found</td></tr>`;
    };
    const form = (r = {}) =>
      F.filter((f) => !f.auto)
        .map((f) => field(f, r[f.k]))
        .join("");
    const save = (r, old) => {
      F.forEach((f) => f.t == "number" && (r[f.k] = +r[f.k]));
      const d = DB.get(key);
      if (old) {
        Object.assign(
          d.find((x) => x.id == old),
          r,
        );
        log(`Updated ${c.one}`);
      } else {
        r.id =
          c.pre +
          (Math.max(
            0,
            ...d.map((x) => parseInt(String(x.id).replace(/\D/g, "")) || 0),
          ) +
            1);
        d.push(r);
        log(`Added ${c.one}: ${r.name || r.title || r.subject || r.id}`);
      }
      DB.set(key, d);
      toast(`${c.one} saved`);
      draw();
    };
    $("#q").oninput = draw;
    $("#f") && ($("#f").onchange = draw);
    draw();
    if (!ro) {
      $("#add").onclick = () => modal("Add " + c.one, form(), (r) => save(r));
      $("#tb").onclick = (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        const d = DB.get(key);
        if (b.dataset.e) {
          const r = d.find((x) => x.id == b.dataset.e);
          modal("Edit " + c.one, form(r), (n) => save(n, r.id));
        } else if (confirm("Delete this record?")) {
          DB.set(
            key,
            d.filter((x) => x.id != b.dataset.d),
          );
          log(`Deleted ${c.one} ${b.dataset.d}`);
          toast("Deleted");
          draw();
        }
      };
    }
  }

  const opt = (k) => () => DB.get(k).map((x) => x.name);
  const stuOpt = () =>
    DB.get("students").map((s) => [s.id, `${s.id} – ${s.name}`]);
  const ID = { k: "id", l: "ID", auto: 1 };
  const CFG = {
    students: () =>
      crud("students", {
        title: "students",
        one: "Student",
        pre: "S",
        filter: { k: "course", l: "Courses", o: opt("courses") },
        fields: [
          ID,
          { k: "name", l: "Name" },
          { k: "course", l: "Course", t: "select", o: opt("courses") },
          {
            k: "sem",
            l: "Sem",
            t: "select",
            o: ["1", "2", "3", "4", "5", "6"],
          },
          { k: "email", l: "Email", t: "email" },
          { k: "phone", l: "Phone", t: "tel" },
          { k: "address", l: "Address" },
          { k: "status", l: "Status", t: "select", o: ["Active", "Inactive"] },
        ],
      }),
    teachers: () =>
      crud("teachers", {
        title: "teachers",
        one: "Teacher",
        pre: "T",
        filter: {
          k: "dept",
          l: "Departments",
          o: () => ["Computer Science", "Management", "Science"],
        },
        fields: [
          ID,
          { k: "name", l: "Name" },
          { k: "subject", l: "Subject" },
          {
            k: "dept",
            l: "Department",
            t: "select",
            o: ["Computer Science", "Management", "Science"],
          },
          { k: "email", l: "Email", t: "email" },
          { k: "phone", l: "Phone", t: "tel" },
        ],
      }),
    courses: () =>
      crud("courses", {
        title: "courses",
        one: "Course",
        pre: "C",
        fields: [
          ID,
          { k: "name", l: "Course" },
          { k: "duration", l: "Duration" },
          { k: "seats", l: "Seats", t: "number" },
          { k: "hod", l: "Head of Dept.", t: "select", o: opt("teachers") },
        ],
      }),
    timetable: () => {
      const me = DB.get("students").find((s) => s.id == S.id);
      crud("timetable", {
        title: "timetable",
        one: "Class",
        pre: "TT",
        scope: (r) => S.role == "admin" || r.course == me?.course,
        filter: {
          k: "day",
          l: "Days",
          o: () => [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
        },
        fields: [
          ID,
          {
            k: "day",
            l: "Day",
            t: "select",
            o: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
          },
          { k: "time", l: "Time" },
          { k: "subject", l: "Subject" },
          { k: "teacher", l: "Teacher", t: "select", o: opt("teachers") },
          { k: "room", l: "Room" },
          { k: "course", l: "Course", t: "select", o: opt("courses") },
        ],
      });
    },
    results: () =>
      crud("results", {
        title: "results",
        one: "Result",
        pre: "R",
        scope: (r) => S.role == "admin" || r.student == S.id,
        filter: {
          k: "exam",
          l: "Exams",
          o: () => ["Mid-Term", "Final", "Internal"],
        },
        fmt: { student: (v) => names()[v] || v },
        fields: [
          ID,
          { k: "student", l: "Student", t: "select", o: stuOpt },
          {
            k: "exam",
            l: "Exam",
            t: "select",
            o: ["Mid-Term", "Final", "Internal"],
          },
          { k: "subject", l: "Subject" },
          { k: "marks", l: "Marks", t: "number" },
          { k: "max", l: "Out of", t: "number" },
        ],
      }),
    fees: () =>
      crud("fees", {
        title: "fees",
        one: "Fee Record",
        pre: "F",
        scope: (r) => S.role == "admin" || r.student == S.id,
        filter: {
          k: "status",
          l: "Status",
          o: () => ["Paid", "Partial", "Pending"],
        },
        fmt: {
          student: (v) => names()[v] || v,
          amount: (v) => "₹" + v,
          paid: (v) => "₹" + v,
        },
        fields: [
          ID,
          { k: "student", l: "Student", t: "select", o: stuOpt },
          { k: "amount", l: "Total", t: "number" },
          { k: "paid", l: "Paid", t: "number" },
          { k: "due", l: "Due Date", t: "date" },
          {
            k: "status",
            l: "Status",
            t: "select",
            o: ["Paid", "Partial", "Pending"],
          },
        ],
      }),
    notices: () =>
      crud("notices", {
        title: "notices",
        one: "Notice",
        pre: "N",
        scope: (r) => S.role == "admin" || r.audience != "Teachers",
        filter: {
          k: "audience",
          l: "Audiences",
          o: () => ["All", "Students", "Teachers"],
        },
        fields: [
          ID,
          { k: "title", l: "Title" },
          { k: "body", l: "Message", t: "textarea" },
          { k: "date", l: "Date", t: "date" },
          {
            k: "audience",
            l: "Audience",
            t: "select",
            o: ["All", "Students", "Teachers"],
          },
        ],
      }),
    attendance,
    admin: adminDash,
    student: studentDash,
    profile,
  };

  function attendance() {
    const co = DB.get("courses");
    $("#main").innerHTML =
      `<div class="bar"><input type="date" id="dt" value="${today}"><select id="cs">${co.map((c) => `<option>${c.name}</option>`).join("")}</select><button class="btn" id="sv">💾 Save Attendance</button></div><div class="grid2"><div class="card glass"><h3>Mark Attendance</h3><div id="ml"></div></div><div class="card glass"><h3>Attendance Report</h3><div id="rp"></div></div></div>`;
    const list = () => {
      const at = DB.get("attendance")[$("#dt").value] || {};
      $("#ml").innerHTML =
        DB.get("students")
          .filter((s) => s.course == $("#cs").value)
          .map(
            (s) =>
              `<div class="mark"><span>${esc(s.name)}</span><label class="rd"><input type="radio" name="a_${s.id}" value="P" ${at[s.id] != "A" ? "checked" : ""}>P</label><label class="rd a"><input type="radio" name="a_${s.id}" value="A" ${at[s.id] == "A" ? "checked" : ""}>A</label></div>`,
          )
          .join("") || '<p class="empty">No students in this course</p>';
    };
    const rep = () => {
      $("#rp").innerHTML = tbl(
        ["Student", "Course", "Attendance"],
        DB.get("students").map((s) => {
          const p = attPct(s.id);
          return [
            esc(s.name),
            s.course,
            `<div class="pb"><i class="${p < 75 ? "low" : ""}" style="width:${p}%"></i></div><small>${p}%</small>`,
          ];
        }),
      );
    };
    $("#dt").onchange = $("#cs").onchange = list;
    $("#sv").onclick = () => {
      const a = DB.get("attendance"),
        d = $("#dt").value;
      if (!d) return toast("Select a date");
      a[d] = a[d] || {};
      $$("#ml input:checked").forEach((i) => (a[d][i.name.slice(2)] = i.value));
      DB.set("attendance", a);
      log(`Attendance marked for ${$("#cs").value} on ${d}`);
      toast("Attendance saved");
      rep();
    };
    list();
    rep();
  }

  function adminDash() {
    const at = DB.get("attendance"),
      ds = Object.keys(at).sort().slice(-7);
    const pct = (d) => {
      const v = Object.values(at[d]);
      return v.length
        ? Math.round((v.filter((x) => x == "P").length / v.length) * 100)
        : 0;
    };
    const st = [
      ["🎓", "Total Students", DB.get("students").length, "#students"],
      ["👨‍🏫", "Total Teachers", DB.get("teachers").length, "#teachers"],
      ["📚", "Total Courses", DB.get("courses").length, "#courses"],
      ["⏰", "Total Classes", DB.get("timetable").length, "#timetable"],
    ];
    $("#main").innerHTML =
      `<div class="grid4">${st.map((s) => `<a class="stat glass" href="${s[3]}"><span class="si">${s[0]}</span><div><h2>${s[2]}</h2><small>${s[1]}</small></div></a>`).join("")}</div>
<div class="grid2"><div class="card glass"><h3>Attendance Statistics (last 7 days)</h3><div class="chart">${ds.map((d) => `<div class="col"><span>${pct(d)}%</span><i style="height:${pct(d)}%"></i><small>${d.slice(5)}</small></div>`).join("")}</div></div>
<div class="card glass"><h3>Quick Actions</h3><div class="qa">${[
        ["students", "➕ Add Student"],
        ["attendance", "✅ Mark Attendance"],
        ["results", "📝 Add Result"],
        ["fees", "💳 Manage Fees"],
        ["notices", "📢 Publish Notice"],
        ["timetable", "⏰ Timetable"],
      ]
        .map((a) => `<a class="btn ghost" href="#${a[0]}">${a[1]}</a>`)
        .join("")}</div></div></div>
<div class="grid2"><div class="card glass"><h3>Recent Activities</h3><ul class="feed">${DB.get(
        "log",
      )
        .map((l) => `<li>${esc(l.m)}<small>${l.t}</small></li>`)
        .join("")}</ul></div>
<div class="card glass"><h3>Notice Board</h3><ul class="feed">${DB.get(
        "notices",
      )
        .slice(-4)
        .reverse()
        .map(
          (n) =>
            `<li><b>${esc(n.title)}</b>${esc(n.body)}<small>${n.date} · ${n.audience}</small></li>`,
        )
        .join("")}</ul></div></div>`;
  }

  function studentDash() {
    const s = DB.get("students").find((x) => x.id == S.id) || {},
      ap = attPct(s.id),
      co = DB.get("courses").find((c) => c.name == s.course) || {};
    const rs = DB.get("results").filter((r) => r.student == s.id),
      fe = DB.get("fees").filter((f) => f.student == s.id);
    $("#main").innerHTML =
      `<div class="grid2"><div class="card glass prof"><div class="av big">${esc(s.name?.[0])}</div><h2>${esc(s.name)}</h2><span class="badge ${String(s.status).toLowerCase()}">${s.status}</span><ul class="info"><li>🆔 ${s.id}</li><li>📚 ${s.course} · Semester ${s.sem}</li><li>✉️ ${esc(s.email)}</li><li>📞 ${esc(s.phone)}</li><li>📍 ${esc(s.address)}</li></ul><a class="btn" href="#profile">✏️ Update Profile</a></div>
<div><div class="card glass center"><h3>Attendance</h3><div class="ring" style="--p:${ap}"><b>${ap}%</b></div><small>${ap < 75 ? "⚠️ Below 75% requirement" : "✅ Eligible for exams"}</small></div>
<div class="card glass"><h3>Course Details</h3><p>${esc(co.name)} · ${esc(co.duration)} · HOD: ${esc(co.hod)}</p></div></div></div>
<div class="card glass"><h3>Examination Results</h3>${tbl(
        ["Exam", "Subject", "Marks", "%"],
        rs.map((r) => [
          r.exam,
          esc(r.subject),
          `${r.marks}/${r.max}`,
          Math.round((r.marks / r.max) * 100) + "%",
        ]),
      )}</div>
<div class="grid2"><div class="card glass"><h3>Class Timetable</h3>${tbl(
        ["Day", "Time", "Subject", "Room"],
        DB.get("timetable")
          .filter((t) => t.course == s.course)
          .map((t) => [t.day, t.time, esc(t.subject), esc(t.room)]),
      )}</div>
<div class="card glass"><h3>Fees Status</h3>${tbl(
        ["Total", "Paid", "Status"],
        fe.map((f) => [
          "₹" + f.amount,
          "₹" + f.paid,
          `<span class="badge ${f.status.toLowerCase()}">${f.status}</span>`,
        ]),
      )}<h3 class="mt">College Notices</h3><ul class="feed">${DB.get("notices")
        .filter((n) => n.audience != "Teachers")
        .slice(-3)
        .reverse()
        .map((n) => `<li><b>${esc(n.title)}</b>${esc(n.body)}</li>`)
        .join("")}</ul></div></div>`;
  }

  function profile() {
    const adm = S.role == "admin",
      s = adm ? { name: S.name } : DB.get("students").find((x) => x.id == S.id);
    const fs = adm
      ? [{ k: "name", l: "Full Name" }]
      : [
          { k: "name", l: "Full Name" },
          { k: "email", l: "Email", t: "email" },
          { k: "phone", l: "Phone", t: "tel" },
          { k: "address", l: "Address" },
        ];
    $("#main").innerHTML =
      `<div class="grid2"><form class="card glass" id="pf"><h3>👤 Profile Management</h3>${fs.map((f) => field(f, s[f.k])).join("")}<button class="btn">Save Profile</button></form>
<form class="card glass" id="pw"><h3>🔒 Change Password</h3><label>New Password<input type="password" name="p" minlength="6" required></label><button class="btn">Update Password</button><hr><h3>⚙️ Settings</h3><p class="muted">Theme: Dark (premium). Data is stored in this browser's LocalStorage.</p><br><button type="button" class="btn danger" id="rs">Reset Demo Data</button></form></div>`;
    $("#pf").onsubmit = (e) => {
      e.preventDefault();
      const v = Object.fromEntries(new FormData(e.target));
      if (!adm) {
        const d = DB.get("students");
        Object.assign(
          d.find((x) => x.id == S.id),
          v,
        );
        DB.set("students", d);
      }
      store.set("session", { ...S, name: v.name });
      log(`Profile updated: ${v.name}`);
      toast("Profile saved");
      setTimeout(() => location.reload(), 600);
    };
    $("#pw").onsubmit = (e) => {
      e.preventDefault();
      store.set("pw_" + S.id, e.target.p.value);
      toast("Password updated");
      e.target.reset();
    };
    $("#rs").onclick = () => {
      if (confirm("Reset all demo data?")) {
        Object.keys(localStorage)
          .filter((k) => k.startsWith("scms2_") && k != "scms2_session")
          .forEach((k) => localStorage.removeItem(k));
        location.reload();
      }
    };
  }

  function shell(title) {
    const adm = S.role == "admin";
    const NAV = [
      ["admin", "📊", "Dashboard"],
      ["students", "🎓", "Students"],
      ["teachers", "👨‍🏫", "Teachers"],
      ["courses", "📚", "Courses"],
      ["attendance", "🗓️", "Attendance"],
      ["timetable", "⏰", "Timetable"],
      ["results", "📝", "Results"],
      ["fees", "💳", "Fees"],
      ["notices", "📢", "Notices"],
      ["profile", "⚙️", "Profile & Settings"],
    ];
    const nav = NAV.filter(
      (n) =>
        adm ||
        [
          "admin",
          "timetable",
          "results",
          "fees",
          "notices",
          "profile",
        ].includes(n[0]),
    )
      .map((n) => {
        const k = !adm && n[0] == "admin" ? "student" : n[0];
        return `<a href="#${k}" class="${page == k ? "on" : ""}"><span>${n[1]}</span>${n[2]}</a>`;
      })
      .join("");
    app.innerHTML = `<aside id="side" class="glass"><div class="brand">🎓<div><b>UNSKILLS</b><small>College of Technology</small></div></div><nav>${nav}</nav><button class="btn ghost" id="out">⎋ Logout</button></aside><div class="wrap"><header class="glass"><button class="ic" id="bg">☰</button><h2>${title}</h2><div class="user"><div class="av">${esc(S.name[0])}</div><div>${esc(S.name)}<small>${S.role}</small></div></div></header><main id="main"></main><footer>Smart College Management System · Developed by Hrishi Kumar Prajapati (BCA) · Guided by Mr. Ankit Vishwakarma, Sandeep Sir &amp; Akhil Sir</footer></div>`;
    $("#out").onclick = () => {
      localStorage.removeItem("scms2_session");
      location = "#login";
    };
    $("#bg").onclick = () => $("#side").classList.toggle("open");
  }

  function login() {
    if (S) {
      location = S.role == "admin" ? "#admin" : "#student";
      return;
    }
    let role = "admin";
    app.innerHTML = `<div class="nm" data-t="light"><button type="button" class="nm-t" id="th" title="Toggle theme">🌙</button><form class="nm-card" id="lf" novalidate><span class="nm-ring"></span><span class="nm-orbit"><i></i></span><div class="nm-av">🎓</div><h2>Welcome Back</h2><p class="sub">UNSKILLS College of Technology</p><div class="nm-tabs"><button type="button" class="on" data-r="admin">Admin</button><button type="button" data-r="student">Student</button></div><div class="nm-in"><span>👤</span><input id="u" placeholder="Admin ID" autocomplete="off"></div><div class="nm-in"><span>🔒</span><input id="p" type="password" placeholder="Password"><button type="button" id="eye">👁️</button></div><p class="err" id="er"></p><button class="nm-go" title="Sign in">➜</button></form><p class="demo" id="dm"></p><small class="cr">Developed by Hrishi Kumar Prajapati (BCA) · Guided by Mr. Ankit Vishwakarma, Sandeep Sir &amp; Akhil Sir</small></div>`;
    const demo = () => {
      $("#dm").innerHTML =
        role == "admin"
          ? "Demo: <b>admin</b> / <b>HRISHI123</b> <u>(click to fill)</u>"
          : "Demo: <b>S101</b> / <b>HRISHI123</b> <u>(click to fill)</u>";
      $("#u").placeholder = role == "admin" ? "Admin ID" : "Student ID";
    };
    demo();
    $$(".nm-tabs button").forEach(
      (b) =>
        (b.onclick = () => {
          role = b.dataset.r;
          $$(".nm-tabs button").forEach((x) =>
            x.classList.toggle("on", x == b),
          );
          demo();
          $("#er").textContent = "";
        }),
    );
    $("#dm").onclick = () => {
      $("#u").value = role == "admin" ? "admin" : "S101";
      $("#p").value = role == "admin" ? "HRISHI123" : "HRISHI123";
    };
    const th = $("#th"),
      nm = $(".nm"),
      tv = store.get("theme") || "light";
    nm.dataset.t = tv;
    th.textContent = tv == "dark" ? "☀️" : "🌙";
    th.onclick = () => {
      const n = nm.dataset.t == "dark" ? "light" : "dark";
      nm.dataset.t = n;
      store.set("theme", n);
      th.textContent = n == "dark" ? "☀️" : "🌙";
    };
    $("#eye").onclick = () => {
      const p = $("#p");
      p.type = p.type == "password" ? "text" : "password";
    };
    $("#lf").onsubmit = (e) => {
      e.preventDefault();
      const u = $("#u").value.trim(),
        p = $("#p").value;
      if (!u || !p)
        return ($("#er").textContent = "Please enter both ID and password.");
      if (p.length < 6)
        return ($("#er").textContent =
          "Password must be at least 6 characters.");
      let ses;
      if (role == "admin") {
        if (
          u.toLowerCase() == "admin" &&
          p == (store.get("pw_admin") || "HRISHI123")
        )
          ses = { role, id: "admin", name: "Administrator" };
      } else {
        const s = DB.get("students").find(
          (x) => x.id.toLowerCase() == u.toLowerCase(),
        );
        if (s && p == (store.get("pw_" + s.id) || "HRISHI123"))
          ses = { role, id: s.id, name: s.name };
      }
      if (!ses)
        return ($("#er").textContent =
          "Invalid credentials. Use the demo login below.");
      store.set("session", ses);
      location = role == "admin" ? "#admin" : "#student";
    };
  }

  const TITLES = {
    admin: "Admin Dashboard",
    student: "Student Dashboard",
    students: "Student Management",
    teachers: "Teacher Management",
    courses: "Course Management",
    attendance: "Attendance",
    timetable: "Timetable",
    results: "Examination Results",
    fees: "Fees Management",
    notices: "Notice Board",
    profile: "Profile & Settings",
  };
  if (page == "login") {
    login();
    pts();
  } else if (!S) location = "#login";
  else if (
    S.role != "admin" &&
    ["admin", "students", "teachers", "courses", "attendance"].includes(page)
  )
    location = "#student";
  else if (S.role == "admin" && page == "student") location = "#admin";
  else {
    shell(TITLES[page]);
    CFG[page]();
    fx();
  }

  function pts() {
    const l = $(".nm");
    if (!l) return;
    for (let i = 0; i < 14; i++) {
      const p = document.createElement("span"),
        z = 24 + Math.random() * 90;
      p.className = "bub";
      p.style.cssText = `left:${Math.random() * 95}%;top:${Math.random() * 90}%;width:${z}px;height:${z}px;animation-duration:${6 + Math.random() * 8}s;animation-delay:${-Math.random() * 8}s`;
      l.append(p);
    }
    const c = $(".nm-card");
    l.onmousemove = (e) => {
      const x = e.clientX / innerWidth - 0.5,
        y = e.clientY / innerHeight - 0.5;
      c.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
    };
    l.onmouseleave = () => (c.style.transform = "");
  }
  function fx() {
    $$(".stat h2").forEach((h) => {
      const n = +h.textContent;
      let i = 0;
      const st = Math.max(1, Math.ceil(n / 30));
      const t = setInterval(() => {
        i = Math.min(n, i + st);
        h.textContent = i;
        if (i >= n) clearInterval(t);
      }, 35);
    });
    if (["admin", "student"].includes(page)) {
      const h = new Date().getHours(),
        g =
          h < 12 ? "Good Morning" : h < 17 ? "Good Afternoon" : "Good Evening";
      $("#main").insertAdjacentHTML(
        "afterbegin",
        `<div class="hero"><div><h1>${g}, ${esc(S.name.split(" ")[0])} <span class="wave">👋</span></h1><p>Welcome to <span class="hl">UNSKILLS College of Technology</span> – Smart College Management System</p></div><div class="pills"><span>🎓 BCA Project</span><span>👨‍🏫 Mr. Ankit Vishwakarma</span><span>👨‍🏫 Sandeep Sir</span><span>👨‍🏫 Akhil Sir</span></div></div>`,
      );
    }
    $$(".stat,.prof,.center").forEach((c) => {
      c.onmousemove = (e) => {
        const r = c.getBoundingClientRect(),
          x = (e.clientX - r.left) / r.width - 0.5,
          y = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
      };
      c.onmouseleave = () => (c.style.transform = "");
    });
  }
})();
