export default function QrAttendanceArticle() {
  return (
    <div style={{ overflowWrap: "anywhere" }}>
      <figure style={{margin: "0 0 44px"}}><img src="/images/blog/qr-code-attendance-system-using-python.png" alt="Student QR codes are scanned by webcam, recorded in a database and exported to CSV" width={1672} height={941} style={{display: "block", width: "100%", height: "auto", borderRadius: 18}} /></figure>
      <p>In this project, you will build a QR code attendance system using Python. It will generate a unique QR code for each student, scan the code through a webcam, save attendance in an SQLite database and export records into a CSV file.</p>
      <p>We will use Python, the qrcode library, OpenCV and SQLite to build a basic classroom attendance system. By the end, you will have a working project that can generate student QR codes, record attendance and prevent duplicate entries on the same day.</p>
      <h2>1. What Is a QR Code-Based Attendance Management System?</h2>
      <p>A QR code attendance system uses Quick Response (QR) codes to identify students and record their attendance.</p>
      <p>Each student receives a unique QR code containing their student ID. When the teacher scans the code using a webcam, Python reads the ID, checks whether the student is registered and saves the attendance record.</p>
      <p>Unlike manual attendance, this process reduces repetitive data entry.</p>
      <h3>How does the system work?</h3>
      <p>The project follows this simple workflow:</p>
      <ol>
      <li>Register students in the Python application.</li>
      <li>Generate a unique QR code for each student.</li>
      <li>Display or print the QR codes.</li>
      <li>Scan a student's QR code using a webcam.</li>
      <li>Verify the student ID.</li>
      <li>Save the date and time in the database.</li>
      <li>Export attendance records for reporting.</li>
      </ol>
      <h2>2. Tools and Technologies Required</h2>
      <p>You do not need expensive hardware to build this project. A laptop or desktop computer with a working webcam is enough.</p>
      <div className="article-table-wrap"><table className="article-table"><thead><tr><th scope="col">Tool or technology</th><th scope="col">Purpose</th></tr></thead><tbody>
      <tr><td>Python</td><td>Main programming language</td></tr>
      <tr><td>qrcode</td><td>Generates QR code images</td></tr>
      <tr><td>Pillow</td><td>Saves QR codes as image files</td></tr>
      <tr><td>OpenCV</td><td>Captures webcam video and scans QR codes</td></tr>
      <tr><td>SQLite</td><td>Stores student attendance records</td></tr>
      <tr><td>CSV</td><td>Exports attendance reports</td></tr>
      </tbody></table></div>
      <p>Hardware requirements:</p>
      <ul>
      <li>Laptop or desktop computer</li>
      <li>Webcam (built-in or external)</li>
      <li>Internet connection for installing Python libraries</li>
      </ul>
      <h2>3. Create the Project Environment</h2>
      <p>Before writing code, prepare your Python project folder.</p>
      <h3>Step 1: Install Python</h3>
      <p>Download Python from the official website:</p>
      <p><a href="https://www.python.org/downloads/" target="_blank" rel="noopener noreferrer">https://www.python.org/downloads/</a></p>
      <p>During Windows installation, select the Add Python to PATH option.</p>
      <p>Open Command Prompt and check the installation:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"python --version"}</code></pre>
      <p>Expected result: Your installed Python version will appear.</p>
      <h3>Step 2: Create a project folder</h3>
      <p>Create a folder named:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"QR_Attendance_System"}</code></pre>
      <p>Open Command Prompt inside this folder and create a virtual environment:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"python -m venv venv"}</code></pre>
      <p>Activate it on Windows:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"venv\\Scripts\\activate"}</code></pre>
      <p>For macOS or Linux:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"source venv/bin/activate"}</code></pre>
      <p>A virtual environment keeps project packages separate from other Python projects.</p>
      <h3>Step 3: Install the required libraries</h3>
      <p>Run:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"pip install qrcode[pil] opencv-python"}</code></pre>
      <p>The qrcode package generates QR code images, while OpenCV handles webcam access and QR code detection.</p>
      <p>SQLite and CSV are included with standard Python installations, so you do not need to install them separately.</p>
      <h2>4. Prepare Sample Student Data</h2>
      <p>For this project, we will create a small classroom database with five sample students.</p>
      <p>The following records are fictional and are provided only for learning.</p>
      <div className="article-table-wrap"><table className="article-table"><thead><tr><th scope="col">Student ID</th><th scope="col">Student Name</th><th scope="col">Course</th></tr></thead><tbody>
      <tr><td>STU101</td><td>Rahul Sharma</td><td>BCA</td></tr>
      <tr><td>STU102</td><td>Priya Verma</td><td>BCA</td></tr>
      <tr><td>STU103</td><td>Aman Kumar</td><td>MCA</td></tr>
      <tr><td>STU104</td><td>Neha Singh</td><td>BCA</td></tr>
      <tr><td>STU105</td><td>Rohan Gupta</td><td>MCA</td></tr>
      </tbody></table></div>
      <p>Each student ID will be stored inside a separate QR code.</p>
      <p>When the system scans a QR code, it will use the ID to identify the student.</p>
      <h2>5. Generate Unique QR Codes Using Python</h2>
      <p>The first part of the project generates QR codes for registered students.</p>
      <h3>Step 1: Create a Python file</h3>
      <p>Inside your project folder, create:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"generate_qr.py"}</code></pre>
      <p>Add the following code:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"import qrcode\nimport os\nstudents = {\n    \"STU101\": \"Rahul Sharma\",\n    \"STU102\": \"Priya Verma\",\n    \"STU103\": \"Aman Kumar\",\n    \"STU104\": \"Neha Singh\",\n    \"STU105\": \"Rohan Gupta\"\n}\nos.makedirs(\"student_qr\", exist_ok=True)\nfor student_id, student_name in students.items():\n    qr = qrcode.make(student_id)\n    file_name = f\"student_qr/{student_id}.png\"\n    qr.save(file_name)\n    print(f\"QR generated for {student_name}: {file_name}\")\nprint(\"All student QR codes generated successfully!\")"}</code></pre>
      <h3>Step 2: Run the program</h3>
      <p>Open your terminal and execute:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"python generate_qr.py"}</code></pre>
      <p>Expected result:</p>
      <p>The program creates a folder named student_qr containing five QR code images.</p>
      <p>For example:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"student_qr/\n    STU101.png\n    STU102.png\n    STU103.png\n    STU104.png\n    STU105.png"}</code></pre>
      <p>Each QR code contains the corresponding student's unique ID.</p>
      <p>Why does this step matter at work?</p>
      <p>Unique identification helps organisations connect records to the correct person. The same idea is used in inventory tracking, employee identification and access management systems.</p>
      <h2>6. Create the Attendance Database Using SQLite</h2>
      <p>Generating QR codes is only one part of the project. We also need a place to store attendance records.</p>
      <p>SQLite is a lightweight database that stores information in a local file. It does not require a separate database server. <a href="https://docs.python.org/3/library/sqlite3.html" target="_blank" rel="noopener noreferrer">https://docs.python.org/3/library/sqlite3.html</a></p>
      <h3>Step 1: Create the attendance database</h3>
      <p>Create another Python file:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"scan_attendance.py"}</code></pre>
      <p>Add the following code at the beginning:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"import sqlite3\nfrom datetime import datetime\nimport cv2\nstudents = {\n    \"STU101\": \"Rahul Sharma\",\n    \"STU102\": \"Priya Verma\",\n    \"STU103\": \"Aman Kumar\",\n    \"STU104\": \"Neha Singh\",\n    \"STU105\": \"Rohan Gupta\"\n}\nconn = sqlite3.connect(\"attendance.db\")\ncursor = conn.cursor()\ncursor.execute(\"\"\"\nCREATE TABLE IF NOT EXISTS attendance (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    student_id TEXT NOT NULL,\n    student_name TEXT NOT NULL,\n    attendance_date TEXT NOT NULL,\n    attendance_time TEXT NOT NULL,\n    UNIQUE(student_id, attendance_date)\n)\n\"\"\")\nconn.commit()"}</code></pre>
      <p>The database file attendance.db will be created automatically when the program connects to it.</p>
      <p>The UNIQUE(student_id, attendance_date) constraint prevents the same student from receiving more than one attendance record on the same date.</p>
      <h2>7. Scan QR Codes and Record Attendance</h2>
      <p>Now comes the main part of the project.</p>
      <p>We will use OpenCV to access the webcam and decode QR codes. OpenCV provides a QRCodeDetector class for detecting and decoding QR codes in images. <a href="https://docs.opencv.org/4.6.0/de/dc3/classcv_1_1QRCodeDetector.html" target="_blank" rel="noopener noreferrer">https://docs.opencv.org/4.6.0/de/dc3/classcv_1_1QRCodeDetector.html</a></p>
      <h3>Step 1: Add the webcam scanning code</h3>
      <p>Continue adding the following code to scan_attendance.py, below the database setup:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"camera = cv2.VideoCapture(0)\ndetector = cv2.QRCodeDetector()\nprint(\"Attendance system started.\")\nprint(\"Show a student QR code to the camera.\")\nprint(\"Press Q to close the application.\")\nwhile True:\n    success, frame = camera.read()\n    if not success:\n        print(\"Unable to access webcam.\")\n        break\n    data, points, _ = detector.detectAndDecode(frame)\n    if data:\n        student_id = data.strip()\n        if student_id in students:\n            student_name = students[student_id]\n            now = datetime.now()\n            attendance_date = now.strftime(\"%Y-%m-%d\")\n            attendance_time = now.strftime(\"%H:%M:%S\")\n            cursor.execute(\"\"\"\n                INSERT OR IGNORE INTO attendance\n                (student_id, student_name,\n                 attendance_date, attendance_time)\n                VALUES (?, ?, ?, ?)\n            \"\"\", (\n                student_id,\n                student_name,\n                attendance_date,\n                attendance_time\n            ))\n            conn.commit()\n            if cursor.rowcount == 1:\n                print(\n                    f\"Attendance marked: {student_name} \"\n                    f\"at {attendance_time}\"\n                )\n            else:\n                print(\n                    f\"Attendance already marked for \"\n                    f\"{student_name} today.\"\n                )\n        else:\n            print(\"Invalid student QR code.\")\n    cv2.imshow(\"QR Attendance System\", frame)\n    if cv2.waitKey(1) & 0xFF == ord(\"q\"):\n        break\ncamera.release()\ncv2.destroyAllWindows()\nconn.close()"}</code></pre>
      <h3>Step 2: Run the attendance application</h3>
      <p>Execute:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"python scan_attendance.py"}</code></pre>
      <p>Your webcam should open in a new window.</p>
      <p>Hold one of the generated QR code images in front of the camera.</p>
      <p>Expected result:</p>
      <p>When the system scans a registered student QR code, the terminal displays a message such as:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"Attendance system started.\nAttendance marked: Rahul Sharma at 09:15:20"}</code></pre>
      <p>If you scan Rahul's QR code again on the same date, the system displays:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"Attendance already marked for Rahul Sharma today."}</code></pre>
      <p>If the QR code contains an unknown student ID, it displays:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"Invalid student QR code."}</code></pre>
      <p>Why does this step matter at work?</p>
      <p>Webcam-based QR scanning demonstrates how computer vision can connect physical information to a digital database. Similar workflows are useful in visitor management, event registration and asset tracking.</p>
      <h2>8. Export Attendance Records to CSV</h2>
      <p>Attendance data becomes more useful when teachers can review it in a spreadsheet.</p>
      <p>Python's built-in CSV module allows you to export database records into a file that can be opened in spreadsheet applications. <a href="https://docs.python.org/3/library/csv.html" target="_blank" rel="noopener noreferrer">https://docs.python.org/3/library/csv.html</a></p>
      <h3>Step 1: Create an export file</h3>
      <p>Create:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"export_attendance.py"}</code></pre>
      <p>Add:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"import sqlite3\nimport csv\nconn = sqlite3.connect(\"attendance.db\")\ncursor = conn.cursor()\ncursor.execute(\"\"\"\nSELECT student_id, student_name,\n       attendance_date, attendance_time\nFROM attendance\nORDER BY attendance_date, attendance_time\n\"\"\")\nrecords = cursor.fetchall()\nwith open(\n    \"attendance_report.csv\",\n    \"w\",\n    newline=\"\",\n    encoding=\"utf-8\"\n) as file:\n    writer = csv.writer(file)\n    writer.writerow([\n        \"Student ID\",\n        \"Student Name\",\n        \"Date\",\n        \"Time\"\n    ])\n    writer.writerows(records)\nprint(\"Attendance report exported successfully!\")\nconn.close()"}</code></pre>
      <h3>Step 2: Generate the report</h3>
      <p>Run:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"python export_attendance.py"}</code></pre>
      <p>The program creates:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"attendance_report.csv"}</code></pre>
      <p>Open this file in Microsoft Excel or another spreadsheet application.</p>
      <p>Sample expected output:</p>
      <div className="article-table-wrap"><table className="article-table"><thead><tr><th scope="col">Student ID</th><th scope="col">Student Name</th><th scope="col">Date</th><th scope="col">Time</th></tr></thead><tbody>
      <tr><td>STU101</td><td>Rahul Sharma</td><td>2026-12-10</td><td>09:15:20</td></tr>
      <tr><td>STU102</td><td>Priya Verma</td><td>2026-12-10</td><td>09:16:05</td></tr>
      <tr><td>STU103</td><td>Aman Kumar</td><td>2026-12-10</td><td>09:17:12</td></tr>
      </tbody></table></div>
      <p>The dates and times above are illustrative sample output, not actual scan records.</p>
      <h2>9. Common Errors and How to Fix Them</h2>
      <div className="article-table-wrap"><table className="article-table"><thead><tr><th scope="col">Error</th><th scope="col">Possible reason</th><th scope="col">Solution</th></tr></thead><tbody>
      <tr><td>ModuleNotFoundError: No module named 'qrcode'</td><td>Package is not installed in the active environment</td><td>Run pip install qrcode[pil]</td></tr>
      <tr><td>Webcam does not open</td><td>Camera is unavailable or another application is using it</td><td>Close other camera applications and check camera permissions</td></tr>
      <tr><td>QR code is not detected</td><td>Poor lighting, blurry image or small QR code</td><td>Improve lighting and hold the QR code steadily</td></tr>
      <tr><td>Invalid student QR code</td><td>The QR code contains an ID missing from the student dictionary</td><td>Check the student ID and registered records</td></tr>
      <tr><td>Attendance already marked</td><td>The student already has a record for that date</td><td>This is expected behaviour; the duplicate rule is working</td></tr>
      <tr><td>Database file not found during export</td><td>The scanner has not created the database yet, or the terminal is in another folder</td><td>Run the scanner first and execute scripts from the project folder</td></tr>
      </tbody></table></div>
      <h2>10. Practice Tasks to Improve Your Project</h2>
      <p>Once the basic application works, try these three tasks.</p>
      <h3>Easy: Add more students</h3>
      <p>Add three new students to the students dictionary.</p>
      <p>Answer: Add new unique IDs and names, then run generate_qr.py again. The program will create their QR code images.</p>
      <h3>Medium: Display attendance for one date</h3>
      <p>Try this SQL query:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"SELECT student_name, attendance_time\nFROM attendance\nWHERE attendance_date = '2026-12-10';"}</code></pre>
      <p>Answer: It returns the student names and attendance times recorded for that date. Replace the sample date with the date you want to check.</p>
      <h3>Hard: Calculate attendance percentage</h3>
      <p>Try calculating attendance percentage for a student.</p>
      <p>Formula:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"Attendance Percentage =\n(Classes Attended / Total Classes) * 100"}</code></pre>
      <p>Example answer: If a student attended 18 out of 20 classes:</p>
      <pre style={{overflowX: "auto", padding: 16, background: "#f5f6f7", borderRadius: 8}}><code>{"(18 / 20) * 100 = 90%"}</code></pre>
      <p>To implement this properly, you will also need to store the total number of classes held. The current project records attendance scans but does not yet maintain a class schedule.</p>
      <h2>11. Project Completion Checklist</h2>
      <p>Before presenting your project, verify each item:</p>
      <ul>
      <li>Python is installed and working.</li>
      <li>Required libraries are installed.</li>
      <li>Student QR codes are generated.</li>
      <li>Webcam opens successfully.</li>
      <li>Registered QR codes are detected.</li>
      <li>Unknown student IDs are rejected.</li>
      <li>Attendance date and time are stored.</li>
      <li>Duplicate attendance is prevented for the same date.</li>
      <li>Attendance records are saved in SQLite.</li>
      <li>CSV report is generated successfully.</li>
      </ul>
      <h2>12. How to Explain This Project in Your Resume or Interview</h2>
      <p>A practical project can demonstrate your programming, database and problem-solving skills.</p>
      <p>Resume project description:</p>
      <p>QR Code-Based Attendance Management System | Python</p>
      <ul>
      <li>Developed a QR-based attendance application using Python and OpenCV for webcam-based student identification.</li>
      <li>Implemented QR code generation using the qrcode library and stored attendance records in SQLite.</li>
      <li>Added duplicate attendance prevention using database constraints and automated CSV report generation.</li>
      </ul>
      <p>Interview questions you should prepare for:</p>
      <ul>
      <li>Why did you choose QR codes for attendance?</li>
      <li>How does OpenCV detect and decode a QR code?</li>
      <li>Why did you use SQLite instead of a cloud database?</li>
      <li>How does the system prevent duplicate attendance?</li>
      <li>What improvements would you make to prevent students from sharing QR codes?</li>
      </ul>
      <p>Be ready to explain the code and demonstrate the project. Do not claim features that you have not implemented.</p>
      <h2>13. Limitations and Possible Improvements</h2>
      <p>This is a basic learning project, not a production-ready attendance platform.</p>
      <p>A static QR code can be photographed or shared with another person. Therefore, scanning a registered QR code does not prove that the registered student is physically present.</p>
      <p>You can improve the system by adding:</p>
      <ul>
      <li>Time-limited QR codes for each class session.</li>
      <li>Teacher login and authentication.</li>
      <li>A web dashboard for managing students.</li>
      <li>MySQL or Firebase integration.</li>
      <li>Attendance percentage calculations.</li>
      <li>Date-wise and student-wise reports.</li>
      <li>Additional verification by the teacher.</li>
      </ul>
      <p>These improvements can help turn the basic project into a more complete student management application.</p>
      <h2>14. Frequently Asked Questions</h2>
      <div className="faq-list">
      <details><summary>1. What is a QR code attendance system using Python?</summary>
      <p>It is an attendance application that uses QR codes to identify students. Python generates the QR codes, scans them through a webcam and records attendance in a database. This project demonstrates how programming, computer vision and database management can work together in a practical classroom application.</p>
      </details>
      <details><summary>2. Which Python libraries are required for this project?</summary>
      <p>The main external libraries are qrcode and opencv-python. The first generates QR code images, while OpenCV captures webcam frames and detects QR codes. SQLite, CSV and datetime are part of Python's standard library, so separate installation is not normally required.</p>
      </details>
      <details><summary>3. Can I build this project without a webcam?</summary>
      <p>Yes. You can modify the project to read QR code images from a folder instead of using a live camera. However, the current implementation uses OpenCV's webcam capture feature. A webcam is recommended if you want to demonstrate the complete scanning workflow during a college presentation.</p>
      </details>
      <details><summary>4. Where are attendance records stored?</summary>
      <p>This tutorial stores attendance records in a local SQLite database named attendance.db. The database saves the student ID, student name, attendance date and scan time. You can export these records into a CSV file and open that file in Microsoft Excel for further analysis.</p>
      </details>
      <details><summary>5. How does the system prevent duplicate attendance?</summary>
      <p>The database uses a unique constraint on the combination of student ID and attendance date. When the same student is scanned again on that date, SQLite ignores the duplicate entry. This prevents multiple attendance records for one student on the same day.</p>
      </details>
      <details><summary>6. Can I use MySQL instead of SQLite?</summary>
      <p>Yes. You can replace SQLite with MySQL if you want to build a larger application with a separate database server. You will need a MySQL connector, database configuration and suitable SQL queries. SQLite is a simpler starting point for beginners because it does not require a separate server.</p>
      </details>
      <details><summary>7. Is this project suitable for a final-year college project?</summary>
      <p>Yes. It is a useful starting point for BCA, MCA and computer science students because it combines Python programming, QR code generation, computer vision and database operations. For a stronger final-year project, add authentication, session-based QR codes, a dashboard and detailed attendance analytics.</p>
      </details>
      <details><summary>8. Is a QR code attendance system completely secure?</summary>
      <p>No. A static QR code can be copied or shared, so scanning it alone cannot verify the student's identity. A stronger system can use time-limited QR codes, teacher authentication and additional identity checks. Explain these limitations clearly when presenting the project.</p>
      </details></div>
      <h2>Conclusion</h2>
      <p>A QR code-based attendance management system is a practical way to learn Python through a real-world problem. In this project, you generated unique student QR codes, scanned them using OpenCV, stored attendance in SQLite and exported records into CSV.</p>
      <p>You also learned how Python libraries, databases and computer vision can work together to automate a manual process.</p>
      <p>Once the basic version is working, you can extend it with a web dashboard, session-based QR codes and attendance analytics.</p>
      <p>Want to build more practical Python and data analytics projects? Explore the hands-on learning programmes at TechnoExcel to strengthen your programming and analytical skills.</p>
    </div>
  );
}
