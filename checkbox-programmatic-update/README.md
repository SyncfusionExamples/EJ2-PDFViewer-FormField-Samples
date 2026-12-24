# Checkbox Programmatic Update

## Description and Purpose

This standalone Angular sample demonstrates how to update a PDF form checkbox and flatten PDF signature fields with the Syncfusion Angular PDF Viewer and Syncfusion PDF library. The sample loads an interactive PDF through `ejs-pdfviewer`, retrieves form fields, toggles the `Check Box1` field by code, saves the document as a Blob, processes it with the PDF library, and reloads the resulting document in the viewer.

The implementation is intended to show form field automation and document post-processing in one workflow.

## Features

### Standalone Syncfusion PDF Viewer

The sample registers the required PDF Viewer services and initializes the standalone viewer with a document path and the viewer resource URL.

```html
<ejs-pdfviewer
  #pdfviewer
  id="pdfViewer"
  [documentPath]="document"
  [resourceUrl]="resource"
  style="height:640px;display:block">
</ejs-pdfviewer>
```

```typescript
providers: [
  LinkAnnotationService,
  MagnificationService,
  ToolbarService,
  NavigationService,
  TextSelectionService,
  AnnotationService,
  FormFieldsService,
  FormDesignerService
]
```

### Retrieve and Toggle a Checkbox Programmatically

`retrieveFormFields()` obtains the form fields loaded in the viewer. The sample finds the field named `Check Box1` and uses `formDesigner.updateFormField()` to change its checked state.

```typescript
const viewer = this.viewer;
if (viewer) {
  const forms = viewer.retrieveFormFields();

  for (const form of forms) {
    if (form.name === 'Check Box1') {
      viewer.formDesigner.updateFormField(form, {
        isChecked: !form.isChecked
      } as any);
    }
  }
}
```

### Save the PDF as a Blob

`saveAsBlob()` exports the current viewer document, including form changes, as a PDF Blob.

```typescript
viewer.saveAsBlob().then((data: Blob) => {
  const reader = new FileReader();

  reader.onload = () => {
    const base64data = reader.result as string;
    console.log('Base64 Data:', base64data);
  };

  reader.readAsDataURL(data);
});
```

### Flatten Signature Fields

After saving the PDF, the sample creates a `PdfDocument`, finds signature fields named `Signature2` or `Signature3`, and sets `flatten = true`. It saves the processed document and reloads it in the PDF Viewer.

```typescript
const doc = new PdfDocument(
  base64data.replace('data:application/pdf;base64,', '')
);

const form = doc.form;
for (let i = 0; i < form.count; i++) {
  const field = form.fieldAt(i);
  if (field.name === 'Signature2' || field.name === 'Signature3') {
    field.flatten = true;
  }
}

const output = doc.save();
doc.destroy();
viewer.load(output, '');
```

> The sample's license registration must be replaced with a valid Syncfusion license key before running in an authorized environment.

## Folder Structure

```text
checkbox-programmatic-update/
|-- angular.json                 Angular CLI project configuration
|-- package.json                Dependencies and npm scripts
|-- public/
|   `-- favicon.ico
`-- src/
    |-- index.html              Application host page
    |-- main.ts                 License registration and Angular bootstrap
    |-- styles.css              Syncfusion PDF Viewer Material 3 theme import
    `-- app/
        |-- app.ts              PDF Viewer setup and form-field operations
        |-- app.config.ts       Angular application configuration
        `-- app.css             Component stylesheet
```

## How to Run the Sample

1. Open a terminal in the `checkbox-programmatic-update` folder.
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
6. Use the **saveAsBlob** button to export the current PDF and flatten `Signature2` or `Signature3`.
7. Use the **uncheck** button to toggle `Check Box1` programmatically.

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
