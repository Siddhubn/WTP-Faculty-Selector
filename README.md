# WTP Faculty Selector

**[Try the live demo](https://siddhubn.github.io/WTP-Faculty-Selector/)** · Uses fictional sample entries only.

A browser app for drawing a faculty name at random during an event or classroom activity. Click **Start** to load the workbook, play a short spinner, and reveal one selection.

## Run locally

From the repository root, start a static server with Python 3:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000) and click **Start**. Opening `index.html` directly is not enough because the page fetches the workbook over HTTP.

## Workbook and implementation

Place an authorized workbook named `AIT_details.xlsx` next to `index.html`. The selector reads the first cell of each nonempty row across all worksheets. Use one entry per row in the first column, without headers or duplicates. Repeat draws may pick the same entry.

The app uses HTML, CSS, vanilla JavaScript, and the bundled SheetJS parser. There is no backend or database.
