import { useState, useEffect, useMemo, useReducer } from "react";
import {
  Search,
  Download,
  UserPlus,
  Edit3,
  Trash2,
  Check,
  X,
  ChevronDown,
  ChevronRight,
  Wallet,
  Users,
  AlertCircle,
  TrendingUp,
} from "lucide-react";

import { INITIAL_FEE_STUDENTS } from "../../data/siteData";

const initialStudents = INITIAL_FEE_STUDENTS;

const GRADE_OPTIONS = [
  "Kindergarten",
  "1st Grade",
  "2nd Grade",
  "3rd Grade",
  "4th Grade",
  "5th Grade",
  "6th Grade",
  "7th Grade",
  "8th Grade",
  "9th Grade",
  "10th Grade",
  "11th Grade",
  "12th Grade",
];

const studentReducer = (state, action) => {
  switch (action.type) {
    case "SET_STUDENTS":
      return { ...state, students: action.payload };
    case "ADD_STUDENT":
      return { ...state, students: [...state.students, action.payload] };
    case "UPDATE_STUDENT":
      return {
        ...state,
        students: state.students.map((s) => (s.id === action.payload.id ? action.payload : s)),
      };
    case "DELETE_STUDENT":
      return { ...state, students: state.students.filter((s) => s.id !== action.payload) };
    case "TOGGLE_PAYMENT":
      return {
        ...state,
        students: state.students.map((s) => {
          if (s.id === action.payload) {
            const nowPaid = !s.paid;
            return {
              ...s,
              paid: nowPaid,
              paymentDate: nowPaid ? new Date().toISOString().split("T")[0] : null,
            };
          }
          return s;
        }),
      };
    case "SET_SEARCH":
      return { ...state, searchTerm: action.payload };
    case "SET_FILTER_PAID":
      return { ...state, filterPaid: action.payload };
    case "SET_FILTER_GRADE":
      return { ...state, filterGrade: action.payload };
    case "SET_EDITING":
      return { ...state, editingStudent: action.payload };
    case "SET_EDIT_FORM":
      return { ...state, editFormData: action.payload };
    case "TOGGLE_PAID_LIST":
      return { ...state, showPaidList: !state.showPaidList };
    case "TOGGLE_UNPAID_LIST":
      return { ...state, showUnpaidList: !state.showUnpaidList };
    case "UPDATE_NEW_STUDENT":
      return { ...state, newStudent: { ...state.newStudent, ...action.payload } };
    case "RESET_NEW_STUDENT":
      return {
        ...state,
        newStudent: {
          name: "",
          grade: "",
          feeAmount: 250,
          paid: false,
          dueDate: new Date().toISOString().split("T")[0],
          paymentDate: null,
        },
      };
    case "SET_FORM_ERRORS":
      return { ...state, formErrors: action.payload };
    case "CLEAR_FORM_ERRORS":
      return { ...state, formErrors: {} };
    case "TOGGLE_BULK_SELECT":
      return {
        ...state,
        selectedStudents: action.payload.isSelected
          ? [...state.selectedStudents, action.payload.id]
          : state.selectedStudents.filter((id) => id !== action.payload.id),
      };
    case "SELECT_ALL":
      return { ...state, selectedStudents: action.payload };
    case "CLEAR_SELECTION":
      return { ...state, selectedStudents: [] };
    default:
      return state;
  }
};

const loadInitialStudents = () => {
  try {
    const saved = localStorage.getItem("studentFeeData");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore malformed localStorage entries
  }
  return initialStudents;
};

export default function StudentFeeTracker() {
  const [state, dispatch] = useReducer(studentReducer, undefined, () => ({
    students: loadInitialStudents(),
    searchTerm: "",
    filterPaid: "all",
    filterGrade: "all",
    editingStudent: null,
    editFormData: {},
    showPaidList: true,
    showUnpaidList: true,
    selectedStudents: [],
    formErrors: {},
    newStudent: {
      name: "",
      grade: "",
      feeAmount: 250,
      paid: false,
      dueDate: new Date().toISOString().split("T")[0],
      paymentDate: null,
    },
  }));

  const [searchInput, setSearchInput] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    localStorage.setItem("studentFeeData", JSON.stringify(state.students));
  }, [state.students]);

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch({ type: "SET_SEARCH", payload: searchInput });
    }, 220);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const showNotice = (text) => {
    setNotice(text);
    setTimeout(() => setNotice(""), 3200);
  };

  const {
    students,
    searchTerm,
    filterPaid,
    filterGrade,
    editingStudent,
    editFormData,
    showPaidList,
    showUnpaidList,
    selectedStudents,
    formErrors,
    newStudent,
  } = state;

  const totalStudents = students.length;
  const paidStudents = students.filter((s) => s.paid).length;
  const unpaidStudents = totalStudents - paidStudents;
  const collectedAmount = students.reduce((sum, s) => sum + (s.paid ? s.feeAmount : 0), 0);
  const pendingAmount = students.reduce((sum, s) => sum + (!s.paid ? s.feeAmount : 0), 0);
  const overdueStudents = students.filter(
    (s) => !s.paid && new Date(s.dueDate) < new Date()
  ).length;
  const averageFee =
    students.length > 0
      ? students.reduce((sum, s) => sum + s.feeAmount, 0) / students.length
      : 0;
  const collectionRate = totalStudents > 0 ? Math.round((paidStudents / totalStudents) * 100) : 0;

  const grades = [...new Set(students.map((s) => s.grade))].filter(Boolean);

  const filteredStudents = useMemo(
    () =>
      students.filter((s) => {
        const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesPaid =
          filterPaid === "all" ||
          (filterPaid === "paid" && s.paid) ||
          (filterPaid === "unpaid" && !s.paid);
        const matchesGrade = filterGrade === "all" || s.grade === filterGrade;
        return matchesSearch && matchesPaid && matchesGrade;
      }),
    [students, searchTerm, filterPaid, filterGrade]
  );

  const paidList = useMemo(() => filteredStudents.filter((s) => s.paid), [filteredStudents]);
  const unpaidList = useMemo(() => filteredStudents.filter((s) => !s.paid), [filteredStudents]);

  const startEdit = (student) => {
    dispatch({ type: "SET_EDITING", payload: student.id });
    dispatch({ type: "SET_EDIT_FORM", payload: { ...student } });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    dispatch({
      type: "SET_EDIT_FORM",
      payload: { ...editFormData, [name]: name === "feeAmount" ? Number(value) : value },
    });
  };

  const saveEdit = () => {
    dispatch({ type: "UPDATE_STUDENT", payload: editFormData });
    dispatch({ type: "SET_EDITING", payload: null });
    showNotice("Student record updated.");
  };

  const deleteStudent = (id) => {
    if (window.confirm("Remove this student from the fee tracker?")) {
      dispatch({ type: "DELETE_STUDENT", payload: id });
      showNotice("Student removed.");
    }
  };

  const handleAddStudent = (e) => {
    e.preventDefault();
    const errors = {};
    if (!newStudent.name.trim()) errors.name = "Name is required";
    if (!newStudent.grade) errors.grade = "Grade is required";
    if (newStudent.feeAmount <= 0) errors.feeAmount = "Fee must be greater than 0";
    if (!newStudent.dueDate) errors.dueDate = "Due date is required";

    if (Object.keys(errors).length > 0) {
      dispatch({ type: "SET_FORM_ERRORS", payload: errors });
      return;
    }

    const entry = {
      ...newStudent,
      id: Date.now(),
      paymentDate: newStudent.paid ? new Date().toISOString().split("T")[0] : null,
    };
    dispatch({ type: "ADD_STUDENT", payload: entry });
    dispatch({ type: "RESET_NEW_STUDENT" });
    dispatch({ type: "CLEAR_FORM_ERRORS" });
    showNotice(`Added "${entry.name}" successfully.`);
  };

  const exportToCSV = () => {
    const headers = ["ID", "Name", "Grade", "Fee Amount", "Paid", "Due Date", "Payment Date"];
    const csvData = [
      headers.join(","),
      ...students.map((s) =>
        [
          s.id,
          `"${s.name.replace(/"/g, '""')}"`,
          `"${s.grade}"`,
          s.feeAmount,
          s.paid ? "Yes" : "No",
          s.dueDate,
          s.paymentDate || "",
        ].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvData], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `student_fees_report_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const toggleSelectAll = (list) => {
    const ids = list.map((s) => s.id);
    if (ids.every((id) => selectedStudents.includes(id))) {
      dispatch({ type: "SELECT_ALL", payload: selectedStudents.filter((id) => !ids.includes(id)) });
    } else {
      dispatch({ type: "SELECT_ALL", payload: [...new Set([...selectedStudents, ...ids])] });
    }
  };

  const markSelectedPaid = () => {
    if (selectedStudents.length === 0) return;
    if (window.confirm(`Mark ${selectedStudents.length} selected students as paid?`)) {
      selectedStudents.forEach((id) => {
        const s = students.find((st) => st.id === id);
        if (s && !s.paid) dispatch({ type: "TOGGLE_PAYMENT", payload: id });
      });
      dispatch({ type: "CLEAR_SELECTION" });
      showNotice("Selected students marked as paid.");
    }
  };

  const formatDate = (d) => (d ? new Date(d).toLocaleDateString() : "—");

  const renderTable = (list, isPaidTable) => (
    <div className="bento-card overflow-hidden">
      <button
        type="button"
        onClick={() => dispatch({ type: isPaidTable ? "TOGGLE_PAID_LIST" : "TOGGLE_UNPAID_LIST" })}
        className="flex w-full items-center justify-between px-6 py-4 text-left transition-colors hover:bg-canvas-muted/50"
      >
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex h-8 w-8 items-center justify-center rounded-xl ${
              isPaidTable
                ? "bg-forest-100 text-forest-800"
                : "bg-amber-100 text-amber-800"
            }`}
          >
            {isPaidTable ? <Check className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
          </span>
          <div>
            <h2 className="font-display text-xl font-medium text-ink">
              {isPaidTable ? "Paid Students" : "Pending Fees"}
            </h2>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              {list.length} {list.length === 1 ? "record" : "records"}
            </p>
          </div>
        </div>
        {(isPaidTable ? showPaidList : showUnpaidList) ? (
          <ChevronDown className="h-5 w-5 text-ink-muted" />
        ) : (
          <ChevronRight className="h-5 w-5 text-ink-muted" />
        )}
      </button>

      {(isPaidTable ? showPaidList : showUnpaidList) && (
        <div className="overflow-x-auto border-t border-ink/[0.08]">
          <table className="min-w-full divide-y divide-ink/[0.07] text-sm">
            <thead className="bg-canvas-muted/60">
              <tr>
                <th className="px-4 py-3 text-left w-10">
                  <input
                    type="checkbox"
                    aria-label="Select all students in list"
                    checked={
                      list.length > 0 && list.every((s) => selectedStudents.includes(s.id))
                    }
                    onChange={() => toggleSelectAll(list)}
                    className="rounded border-ink/20 accent-forest-700"
                  />
                </th>
                <th className="px-4 py-3 text-left font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                  Student
                </th>
                <th className="px-4 py-3 text-left font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                  Grade
                </th>
                <th className="px-4 py-3 text-left font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                  Fee
                </th>
                <th className="px-4 py-3 text-left font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                  Due Date
                </th>
                <th className="px-4 py-3 text-left font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                  {isPaidTable ? "Paid On" : "Status"}
                </th>
                <th className="px-4 py-3 text-right font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/[0.06] bg-white">
              {list.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-10 text-center text-sm text-ink-muted">
                    No records match your current filters.
                  </td>
                </tr>
              ) : (
                list.map((student) => (
                  <tr key={student.id} className="hover:bg-canvas/70 transition-colors">
                    <td className="px-4 py-3.5">
                      <input
                        type="checkbox"
                        aria-label={`Select ${student.name}`}
                        checked={selectedStudents.includes(student.id)}
                        onChange={(e) =>
                          dispatch({
                            type: "TOGGLE_BULK_SELECT",
                            payload: { id: student.id, isSelected: e.target.checked },
                          })
                        }
                        className="rounded border-ink/20 accent-forest-700"
                      />
                    </td>

                    {editingStudent === student.id ? (
                      <>
                        <td className="px-4 py-2">
                          <input
                            type="text"
                            name="name"
                            value={editFormData.name || ""}
                            onChange={handleEditChange}
                            className="w-full rounded-lg border border-ink/15 px-2.5 py-1.5 text-sm"
                          />
                        </td>
                        <td className="px-4 py-2">
                          <input
                            type="text"
                            name="grade"
                            value={editFormData.grade || ""}
                            onChange={handleEditChange}
                            className="w-full rounded-lg border border-ink/15 px-2.5 py-1.5 text-sm"
                          />
                        </td>
                        <td className="px-4 py-2">
                          <input
                            type="number"
                            name="feeAmount"
                            value={editFormData.feeAmount || 0}
                            onChange={handleEditChange}
                            className="w-24 rounded-lg border border-ink/15 px-2.5 py-1.5 text-sm"
                          />
                        </td>
                        <td className="px-4 py-2">
                          <input
                            type="date"
                            name="dueDate"
                            value={editFormData.dueDate || ""}
                            onChange={handleEditChange}
                            className="rounded-lg border border-ink/15 px-2.5 py-1.5 text-sm"
                          />
                        </td>
                        <td className="px-4 py-2">
                          <input
                            type="date"
                            name="paymentDate"
                            value={editFormData.paymentDate || ""}
                            onChange={handleEditChange}
                            className="rounded-lg border border-ink/15 px-2.5 py-1.5 text-sm"
                          />
                        </td>
                        <td className="px-4 py-2 text-right whitespace-nowrap space-x-2">
                          <button
                            type="button"
                            onClick={saveEdit}
                            className="text-xs font-semibold text-forest-700 hover:underline"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => dispatch({ type: "SET_EDITING", payload: null })}
                            className="text-xs font-medium text-ink-muted hover:underline"
                          >
                            Cancel
                          </button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          <div className="font-semibold text-ink">{student.name}</div>
                          {(student.enrollmentId || student.utr) && (
                            <div className="mt-0.5 font-mono text-[10px] text-ink-muted">
                              {student.enrollmentId}
                              {student.utr ? ` · UTR ${student.utr}` : ""}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3.5 text-ink-secondary whitespace-nowrap">
                          {student.grade}
                        </td>
                        <td className="px-4 py-3.5 font-medium text-ink tabular-nums whitespace-nowrap">
                          ₹{student.feeAmount}
                        </td>
                        <td className="px-4 py-3.5 text-ink-secondary tabular-nums whitespace-nowrap">
                          {formatDate(student.dueDate)}
                        </td>
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          {isPaidTable ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-forest-50 px-2.5 py-1 text-xs font-medium text-forest-800">
                              <Check className="h-3 w-3" />
                              {formatDate(student.paymentDate)}
                            </span>
                          ) : (
                            <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800">
                              Pending
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3.5 text-right whitespace-nowrap space-x-1.5">
                          <button
                            type="button"
                            onClick={() => startEdit(student)}
                            aria-label={`Edit ${student.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-ink/10 text-ink-secondary hover:border-forest-700/30 hover:text-forest-700"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => dispatch({ type: "TOGGLE_PAYMENT", payload: student.id })}
                            aria-label={isPaidTable ? `Mark ${student.name} unpaid` : `Mark ${student.name} paid`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-ink/10 text-ink-secondary hover:border-forest-700/30 hover:text-forest-700"
                          >
                            {isPaidTable ? (
                              <X className="h-3.5 w-3.5" />
                            ) : (
                              <Check className="h-3.5 w-3.5" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteStudent(student.id)}
                            aria-label={`Delete ${student.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-ink/10 text-ink-secondary hover:border-red-300 hover:text-red-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  return (
    <section className="min-h-screen bg-canvas pt-28 pb-24 sm:pt-32 paper-texture">
      <div className="editorial-container space-y-8">
        {/* Heading */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">
              <span className="h-px w-6 bg-brass-500" />
              Staff Administration Portal
            </span>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-ink">
              Student Fee Tracker
            </h1>
            <p className="mt-2 text-sm text-ink-secondary">
              Changes are automatically saved locally in your browser.
            </p>
          </div>
          <button type="button" onClick={exportToCSV} className="btn-secondary self-start sm:self-auto">
            <Download className="h-4 w-4" />
            <span>Export CSV</span>
          </button>
        </div>

        {notice && (
          <div className="rounded-2xl border border-forest-700/20 bg-forest-50 px-5 py-3 text-sm font-medium text-forest-900">
            {notice}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Students", value: totalStudents, sub: `${paidStudents} paid · ${unpaidStudents} pending`, icon: Users },
            { label: "Collected", value: `₹${collectedAmount}`, sub: `Avg. fee ₹${averageFee.toFixed(0)}`, icon: Wallet },
            { label: "Pending", value: `₹${pendingAmount}`, sub: `${overdueStudents} overdue`, icon: AlertCircle },
            { label: "Collection Rate", value: `${collectionRate}%`, sub: "Current cycle", icon: TrendingUp },
          ].map((kpi) => {
            const KpiIcon = kpi.icon;
            return (
              <div key={kpi.label} className="bento-card p-6">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-muted">
                    {kpi.label}
                  </p>
                  <KpiIcon className="h-4 w-4 text-forest-700" />
                </div>
                <p className="mt-3 font-display text-3xl font-medium text-ink tabular-nums">
                  {kpi.value}
                </p>
                <p className="mt-1 text-xs text-ink-muted">{kpi.sub}</p>
              </div>
            );
          })}
        </div>

        {/* Search & Filter Bar */}
        <div className="bento-card p-4 flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
            <input
              type="text"
              placeholder="Search students by name..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full rounded-xl border border-ink/10 bg-canvas/60 pl-10 pr-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-forest-700 focus:bg-white focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <select
              value={filterPaid}
              onChange={(e) => dispatch({ type: "SET_FILTER_PAID", payload: e.target.value })}
              className="rounded-xl border border-ink/10 bg-canvas/60 px-3.5 py-2.5 text-sm text-ink focus:border-forest-700 focus:outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="paid">Paid</option>
              <option value="unpaid">Pending</option>
            </select>
            <select
              value={filterGrade}
              onChange={(e) => dispatch({ type: "SET_FILTER_GRADE", payload: e.target.value })}
              className="rounded-xl border border-ink/10 bg-canvas/60 px-3.5 py-2.5 text-sm text-ink focus:border-forest-700 focus:outline-none"
            >
              <option value="all">All Grades</option>
              {grades.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Bulk Action Bar */}
        {selectedStudents.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-forest-700/20 bg-forest-50 px-5 py-3.5">
            <p className="text-sm font-semibold text-forest-900">
              {selectedStudents.length} student{selectedStudents.length > 1 ? "s" : ""} selected
            </p>
            <div className="flex gap-2">
              <button type="button" onClick={markSelectedPaid} className="btn-primary py-2 text-xs">
                <Check className="h-3.5 w-3.5" />
                <span>Mark as Paid</span>
              </button>
              <button
                type="button"
                onClick={() => dispatch({ type: "CLEAR_SELECTION" })}
                className="btn-secondary py-2 text-xs"
              >
                Clear
              </button>
            </div>
          </div>
        )}

        {/* Tables */}
        <div className="space-y-6">
          {renderTable(paidList, true)}
          {renderTable(unpaidList, false)}
        </div>

        {/* Add Student Form */}
        <div className="bento-card p-7 sm:p-8">
          <div className="mb-6">
            <span className="eyebrow">New Record</span>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-ink">
              Add New Student
            </h2>
          </div>

          <form onSubmit={handleAddStudent} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-ink-secondary">
                  Student Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={newStudent.name}
                  onChange={(e) =>
                    dispatch({ type: "UPDATE_NEW_STUDENT", payload: { name: e.target.value } })
                  }
                  placeholder="Enter full name"
                  className={`w-full rounded-xl border ${
                    formErrors.name ? "border-red-400" : "border-ink/15"
                  } bg-canvas/50 px-3.5 py-2.5 text-sm focus:border-forest-700 focus:bg-white focus:outline-none`}
                />
                {formErrors.name && <p className="mt-1 text-xs text-red-600">{formErrors.name}</p>}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-ink-secondary">
                  Grade *
                </label>
                <select
                  name="grade"
                  value={newStudent.grade}
                  onChange={(e) =>
                    dispatch({ type: "UPDATE_NEW_STUDENT", payload: { grade: e.target.value } })
                  }
                  className={`w-full rounded-xl border ${
                    formErrors.grade ? "border-red-400" : "border-ink/15"
                  } bg-canvas/50 px-3.5 py-2.5 text-sm focus:border-forest-700 focus:bg-white focus:outline-none`}
                >
                  <option value="">Select grade</option>
                  {GRADE_OPTIONS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
                {formErrors.grade && <p className="mt-1 text-xs text-red-600">{formErrors.grade}</p>}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-ink-secondary">
                  Fee Amount (₹) *
                </label>
                <input
                  type="number"
                  name="feeAmount"
                  min="0"
                  value={newStudent.feeAmount}
                  onChange={(e) =>
                    dispatch({
                      type: "UPDATE_NEW_STUDENT",
                      payload: { feeAmount: Number(e.target.value) },
                    })
                  }
                  className={`w-full rounded-xl border ${
                    formErrors.feeAmount ? "border-red-400" : "border-ink/15"
                  } bg-canvas/50 px-3.5 py-2.5 text-sm focus:border-forest-700 focus:bg-white focus:outline-none`}
                />
                {formErrors.feeAmount && (
                  <p className="mt-1 text-xs text-red-600">{formErrors.feeAmount}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-ink-secondary">
                  Due Date *
                </label>
                <input
                  type="date"
                  name="dueDate"
                  value={newStudent.dueDate}
                  onChange={(e) =>
                    dispatch({ type: "UPDATE_NEW_STUDENT", payload: { dueDate: e.target.value } })
                  }
                  className={`w-full rounded-xl border ${
                    formErrors.dueDate ? "border-red-400" : "border-ink/15"
                  } bg-canvas/50 px-3.5 py-2.5 text-sm focus:border-forest-700 focus:bg-white focus:outline-none`}
                />
                {formErrors.dueDate && (
                  <p className="mt-1 text-xs text-red-600">{formErrors.dueDate}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-ink-secondary">
                  Payment Status
                </label>
                <select
                  name="paid"
                  value={newStudent.paid.toString()}
                  onChange={(e) =>
                    dispatch({
                      type: "UPDATE_NEW_STUDENT",
                      payload: { paid: e.target.value === "true" },
                    })
                  }
                  className="w-full rounded-xl border border-ink/15 bg-canvas/50 px-3.5 py-2.5 text-sm focus:border-forest-700 focus:bg-white focus:outline-none"
                >
                  <option value="false">Pending</option>
                  <option value="true">Paid</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn-primary">
              <UserPlus className="h-4 w-4" />
              <span>Add Student</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
