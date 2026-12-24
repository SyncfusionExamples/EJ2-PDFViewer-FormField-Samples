# Signature Flattening

## Description and Purpose

This standalone Angular sample demonstrates signature field flattening and related ink annotation handling with the Syncfusion Angular PDF Viewer and Syncfusion PDF library. It creates a PDF containing two signature fields, loads it in the PDF Viewer, saves the current document as a Blob, applies flattening to form fields or annotations, and reloads the processed PDF.

The sample provides two workflows:

- Flatten signature field `A` while preserving the surrounding document.
- Flatten both signature field `A` and ink annotations contained inside its bounds.

## Features

### Standalone Syncfusion PDF Viewer

The sample configures the PDF Viewer module and services and uses `documentPath` and `resourceUrl` to load the generated PDF.

```html
<ejs-pdfviewer
  #viewer
  id="pdfViewer"
  [resourceUrl]="resourceUrl"
  [documentPath]="documentPath"
  [enableToolbar]="true"
  [enableNavigationToolbar]="true"
  [enableAnnotationToolbar]="false"
  [enableFormDesignerToolbar]="false"
  style="height: 760px; display: block;">
</ejs-pdfviewer>
```

### Create Signature Fields

The sample creates a PDF document, adds text and two `PdfSignatureField` objects, and loads the resulting bytes into the viewer.

```typescript
const doc = new PdfDocument();
const page = doc.addPage();

doc.form.add(new PdfSignatureField(page, 'A', {
  x: 60,
  y: 200,
  width: 220,
  height: 80
}));

doc.form.add(new PdfSignatureField(page, 'B', {
  x: 60,
  y: 340,
  width: 220,
  height: 80
}));
```

### Save the Current PDF as a Blob

`saveAsBlob()` retrieves the current document from the PDF Viewer. The Blob is converted to bytes and passed to `PdfDocument` for processing.

```typescript
const blob = await this.viewer.saveAsBlob();
const bytes = new Uint8Array(await blob.arrayBuffer());
const doc = new PdfDocument(bytes);
```

### Flatten a Signature Field

The first action searches for the signature field named `A` and sets `field.flatten = true`.

```typescript
const form = doc.form;

for (let i = 0; i < form.count; i++) {
  const field = form.fieldAt(i);
  if (field.name === 'A') {
    field.flatten = true;
    break;
  }
}

const output = doc.save();
doc.destroy();
this.viewer.load(output, '');
```

### Flatten a Signature Field and Contained Ink Annotations

The second action flattens field `A` and detects `PdfInkAnnotation` objects whose bounds are inside that field. Matching ink annotations are then flattened before the document is saved and reloaded.

```typescript
if (field.name === 'A') {
  field.flatten = true;
  fieldBounds = field.bounds;
}

for (let i = 0; i < page.annotations.count; i++) {
  const annotation = page.annotations.at(i);

  if (
    annotation instanceof PdfInkAnnotation &&
    fieldBounds &&
    annotation.bounds.x > fieldBounds.x &&
    annotation.bounds.y > fieldBounds.y &&
    annotation.bounds.x + annotation.bounds.width <
      fieldBounds.x + fieldBounds.width &&
    annotation.bounds.y + annotation.bounds.height <
      fieldBounds.y + fieldBounds.height
  ) {
    annotation.flatten = true;
  }
}
```

### Reload the Processed Document

After processing, the sample saves the `PdfDocument` and calls `viewer.load(output, '')` so the viewer displays the updated PDF.

```typescript
const output = doc.save();
doc.destroy();
this.viewer.load(output, '');
```

> The sample's license registration must be replaced with a valid Syncfusion license key before running in an authorized environment.

## Folder Structure

```text
signature-flatten/
|-- angular.json                 Angular CLI project configuration
|-- package.json                Dependencies and npm scripts
|-- public/
|   `-- favicon.ico
`-- src/
    |-- index.html              Application host page
    |-- main.ts                 License registration and Angular bootstrap
    |-- styles.css              Syncfusion PDF Viewer Material 3 theme import
    `-- app/
        |-- app.ts              Viewer setup, PDF creation and flatten operations
        |-- app.config.ts       Angular application configuration
        `-- app.css             Component stylesheet
```

## How to Run the Sample

1. Open a terminal in the `signature-flatten` folder.
2. Replace `YOUR_SYNCFUSION_LICENSE_KEY` in `src/main.ts` with a valid Syncfusion license key.
3. Install the packages:

```bash
npm install
```

4. Start the Angular development server:

```bash
npm start
```

5. Open the local URL displayed by the Angular CLI, normally `http://localhost:4200`.
6. Use **Flatten Signature Field and Reload** to flatten signature field `A`.
7. Use **Flatten Signature Field and Signature, Then Reload** to flatten field `A` and ink annotations contained inside it.

The same application can be built with:

```bash
npm run build
```

## Syncfusion Components and Packages

- `@syncfusion/ej2-angular-pdfviewer`
- `@syncfusion/ej2-pdf`
- `@syncfusion/ej2-base`
- `@syncfusion/ej2-material3-theme`

Official documentation:

- [Getting Started with Angular PDF Viewer](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/angular/getting-started)
- [About Syncfusion PDF Document Processing Library](https://help.syncfusion.com/document-processing/pdf/pdf-library/overview)
