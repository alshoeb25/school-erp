#!/bin/bash

echo "🔍 Verifying All Models"
echo "======================="
echo ""

MODEL_DIR="/mnt/user-data/outputs/school-erp-system/backend-api/models"

# List all model files
echo "📦 Model Files Found:"
echo "--------------------"
ls -1 "$MODEL_DIR"/*.js | grep -v index.js | sort

echo ""
echo "📊 Model Count:"
ls -1 "$MODEL_DIR"/*.js | grep -v index.js | wc -l

echo ""
echo "✅ All Required Models Present:"
echo "------------------------------"

models=(
  "User"
  "School"
  "Board"
  "Class"
  "Section"
  "Subject"
  "AcademicYear"
  "Student"
  "Teacher"
  "Parent"
  "Application"
  "EvaluationRound"
  "AdmissionConfirmation"
  "Attendance"
  "Assignment"
  "AssignmentSubmission"
  "Grade"
  "Test"
  "TestQuestion"
  "TestAttempt"
  "ReportCard"
  "FeeStructure"
  "StudentFee"
  "FeePayment"
  "Book"
  "LibraryTransaction"
  "Fine"
  "Notification"
  "Message"
  "Appointment"
  "LeaveRequest"
  "Complaint"
)

missing=0
for model in "${models[@]}"; do
  if [ -f "$MODEL_DIR/$model.js" ]; then
    echo "✅ $model.js"
  else
    echo "❌ $model.js - MISSING"
    ((missing++))
  fi
done

echo ""
echo "📈 Summary:"
echo "----------"
echo "Total Expected: ${#models[@]}"
echo "Total Found: $((${#models[@]} - missing))"
echo "Missing: $missing"

if [ $missing -eq 0 ]; then
  echo ""
  echo "🎉 SUCCESS! All models are present!"
else
  echo ""
  echo "⚠️  WARNING: $missing model(s) missing!"
fi
