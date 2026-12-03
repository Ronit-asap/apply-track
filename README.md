# ApplyTrack

ApplyTrack is a responsive, browser-based dashboard for organizing internship and job applications. It helps students and job seekers keep application details, application stages, notes, and progress in one clean workspace.

Built with plain HTML, CSS, and JavaScript, ApplyTrack runs directly in the browser and requires no backend, account, API key, or build step.

## Features

- Add applications with company, position, applied date, status, and notes
- Edit or delete individual applications
- View application details from the company name
- Organize applications by:
  - Applied
  - Interview
  - Selected
  - Rejected
- Search applications by company or position
- Filter applications by status
- Sort applications from newest or oldest
- View dashboard totals for:
  - All applications
  - Selected applications
  - Applications currently in progress
  - Rejected applications
- Export all applications to a JSON backup
- Import applications from an ApplyTrack JSON backup
- Clear all saved application data
- Responsive dark interface for desktop, tablet, and mobile screens
- Persistent browser storage with `localStorage`

## Interface

ApplyTrack contains four navigation views:

### Dashboard

Shows key application metrics:

- Total Applications
- Selected
- In Progress
- Rejected

### My Applications

Provides a searchable, sortable application table with edit and delete actions. Clicking a company name opens a details window containing the complete saved information.

### Settings

Includes data management tools for exporting, importing, and clearing application records.

### About

Explains the purpose of ApplyTrack and lists the technologies used.

## How It Works

The application stores a JSON array in the browser's `localStorage` under the key `applications`.

Each application record has this structure:

```json
{
  "company": "Example Company",
  "position": "Software Engineering Intern",
  "appliedDate": "2026-12-03",
  "status": "Interview",
  "notes": "Prepare for the technical interview."
}
```

Supported status values are:

- `Applied`
- `Interview`
- `Selected`
- `Rejected`

Data is saved locally in the current browser and is not sent to a server.

## Running the Project

### Option 1: Open directly

1. Clone the repository:

   ```bash
   git clone https://github.com/Ronit-asap/apply-track.git
   ```

2. Open `index.html` in a modern browser.

### Option 2: Run with a local server

From the project directory:

```bash
cd apply-track
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

Using a local server is recommended because browser behavior can differ when opening HTML files directly.

## Exporting and Importing Data

Open **Settings** to access the data management controls.

### Export

Click **Export Applications** to download `ApplyTrack-Applications.json`.

### Import

Click **Import Applications** and select a valid JSON backup. Imported applications are merged with existing applications, and duplicates are skipped.

Imported records must use the required fields and contain a valid status value.

### Clear

Click **Clear All Applications** to remove every saved application. The app asks for confirmation before deleting data.

## Project Structure

```text
apply-track/
├── index.html
├── style.css
├── script.js
├── README.md
└── .gitignore
```

| File | Purpose |
| --- | --- |
| `index.html` | Page structure, views, forms, modals, table, and navigation |
| `style.css` | Responsive premium dark theme and component styles |
| `script.js` | CRUD actions, filtering, sorting, statistics, storage, import, and export |

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Browser `localStorage`
- Browser `FileReader` and `Blob` APIs

No external JavaScript frameworks or libraries are required.

## Browser Support

ApplyTrack works in current versions of:

- Google Chrome
- Microsoft Edge
- Mozilla Firefox
- Apple Safari

`localStorage` is browser-specific, so data may not be available across different browsers or private browsing sessions.

## Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push the branch
5. Open a pull request

## License

This project is currently provided without a published license. All rights remain with the project author unless a license is added.
