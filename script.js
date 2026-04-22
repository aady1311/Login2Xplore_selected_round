const BASE_URL = "http://api.login2explore.com:5577";
const TOKEN    = "90935274|-31949235970946401|90958579";
const DB       = "SCHOOL-DB";
const REL      = "STUDENT-TABLE";

let recNo = null;

// ── helpers ───────────────────────────────────────────────────────────────────

function showMsg(text, color) {
  $("#msg").text(text).css("color", color || "#333");
}

function setFields(disabled) {
  $("#fullName, #class, #birthDate, #address, #enrollDate").prop("disabled", disabled);
}

function setButtons(save, update, reset) {
  $("#saveBtn").prop("disabled", !save);
  $("#updateBtn").prop("disabled", !update);
  $("#resetBtn").prop("disabled", !reset);
}

function getFormData() {
  return {
    "Roll-No":         $("#rollNo").val().trim(),
    "Full-Name":       $("#fullName").val().trim(),
    "Class":           $("#class").val().trim(),
    "Birth-Date":      $("#birthDate").val(),
    "Address":         $("#address").val().trim(),
    "Enrollment-Date": $("#enrollDate").val()
  };
}

function fillForm(rec) {
  $("#fullName").val(rec["Full-Name"]       || "");
  $("#class").val(rec["Class"]              || "");
  $("#birthDate").val(rec["Birth-Date"]     || "");
  $("#address").val(rec["Address"]          || "");
  $("#enrollDate").val(rec["Enrollment-Date"]|| "");
}

function validate() {
  const d = getFormData();
  for (const [k, v] of Object.entries(d)) {
    if (!v) { showMsg(k + " cannot be empty.", "red"); return false; }
  }
  return true;
}

// ── core ajax ─────────────────────────────────────────────────────────────────

function jpdbCall(url, cmd, jsonStr) {
  return $.ajax({
    url,
    type: "POST",
    contentType: "text/plain",
    data: JSON.stringify({ token: TOKEN, cmd, dbName: DB, rel: REL, jsonStr }),
    dataType: "json"
  });
}

function jpdbGet(rollNo) {
  return jpdbCall(`${BASE_URL}/api/irl`, "GET_BY_KEY", { "Roll-No": rollNo });
}

function jpdbSave(data) {
  return jpdbCall(`${BASE_URL}/api/iml`, "PUT", data);
}

function jpdbUpdate(rno, data) {
  return jpdbCall(`${BASE_URL}/api/iml`, "UPDATE", { [rno]: data });
}

// ── Roll-No change ────────────────────────────────────────────────────────────

$("#rollNo").on("change", function () {
  const rollNo = $(this).val().trim();
  if (!rollNo) return;

  jpdbGet(rollNo)
    .done(function (res) {
      if (res.status === 200) {
        const parsed = typeof res.data === "string" ? JSON.parse(res.data) : res.data;
        recNo = parsed.rec_no;
        fillForm(parsed.record);
        $("#rollNo").prop("disabled", true);
        setFields(false);
        setButtons(false, true, true);
        showMsg("Record found. You can update it.", "#007bff");
        $("#fullName").focus();
      } else {
        recNo = null;
        setFields(false);
        setButtons(true, false, true);
        showMsg("New record. Fill in the details.", "#28a745");
        $("#fullName").focus();
      }
    })
    .fail(function (xhr, status, err) {
      showMsg("Error: " + (xhr.responseText || err || status), "red");
    });
});

// ── Save ──────────────────────────────────────────────────────────────────────

function saveData() {
  if (!validate()) return;
  jpdbSave(getFormData())
    .done(function (res) {
      if (res.status === 200 || res.status === 201) {
        showMsg("Saved successfully!", "#28a745");
        resetForm();
      } else {
        showMsg("Save failed: " + res.message, "red");
      }
    })
    .fail(function (xhr, status, err) {
      showMsg("Error: " + (xhr.responseText || err || status), "red");
    });
}

// ── Update ────────────────────────────────────────────────────────────────────

function updateData() {
  if (!validate()) return;
  jpdbUpdate(recNo, getFormData())
    .done(function (res) {
      if (res.status === 200) {
        showMsg("Updated successfully!", "#007bff");
        resetForm();
      } else {
        showMsg("Update failed: " + res.message, "red");
      }
    })
    .fail(function (xhr, status, err) {
      showMsg("Error: " + (xhr.responseText || err || status), "red");
    });
}

// ── Reset ─────────────────────────────────────────────────────────────────────

function resetForm() {
  $("#enrollForm")[0].reset();
  $("#rollNo").prop("disabled", false);
  recNo = null;
  setFields(true);
  setButtons(false, false, false);
  showMsg("");
  $("#rollNo").focus();
}

// ── Init ──────────────────────────────────────────────────────────────────────
$(document).ready(function () { resetForm(); });
