import { Component, ViewChild } from '@angular/core';
import {
  PdfViewerModule,
  PdfViewerComponent,
  LinkAnnotationService,
  MagnificationService,
  ToolbarService,
  NavigationService,
  TextSelectionService,
  AnnotationService,
  FormFieldsService,
  FormDesignerService
} from '@syncfusion/ej2-angular-pdfviewer';
import {
  PdfDocument,
  PdfFontFamily,
  PdfInkAnnotation,
  PdfSignatureField,
  PdfStandardFont,
  PdfBrush
} from '@syncfusion/ej2-pdf';

interface Box { x: number; y: number; width: number; height: number; }

const FIELD_A: Box = { x: 60, y: 200, width: 220, height: 80 };
const FIELD_B: Box = { x: 60, y: 340, width: 220, height: 80 };

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PdfViewerModule],
  providers: [
    LinkAnnotationService, MagnificationService, ToolbarService, NavigationService,
    TextSelectionService, AnnotationService, FormFieldsService, FormDesignerService
  ],
  template: `
    <header class="top">
      <h1>PDF Viewer: Signature field flattening</h1>
      <p>Flatten a signature field and optionally flatten ink annotations contained within it.</p>
    </header>
    <main class="layout">
      <section class="viewer-col">
          <button id="btn-flatten-field" (click)="flattenAndReload()">Flatten Signature Field and Reload</button>
          <button id="btn-flatten-signature" (click)="flattenSignatureAndReload()">Flatten Signature Field and Signature, Then Reload</button>
        <ejs-pdfviewer #viewer id="pdfViewer"
          [resourceUrl]="resourceUrl"
          [documentPath]="documentPath"
          [enableToolbar]="true"
          [enableNavigationToolbar]="true"
          [enableAnnotationToolbar]="false"
          [enableFormDesignerToolbar]="false"
          style="height: 760px; display: block;">
        </ejs-pdfviewer>
      </section>
    </main>
  `,
  styles: [`
    .top { padding: 12px 20px; background: #f3f4f8; border-bottom: 1px solid #d5d8e0; }
    .top h1 { margin: 0 0 4px; font-size: 20px; }
    .top p { margin: 0; font-size: 14px; }
    .layout { display: flex; gap: 16px; padding: 16px 20px; align-items: flex-start; }
    .viewer-col { flex: 1 1 60%; min-width: 0; }
  `]
})
export class App {
  @ViewChild('viewer') viewer?: PdfViewerComponent;

  public resourceUrl: string = new URL('ej2-pdfviewer-lib', document.baseURI).href;
  public documentPath: string;

  constructor() {
    const bytes = this.createBasePdf();
    this.documentPath = this.toBase64(bytes);
  }

  public async flattenAndReload(): Promise<void> {
    try {
      if (!this.viewer) { return; }
      const blob = await this.viewer.saveAsBlob();
      const bytes = new Uint8Array(await blob.arrayBuffer());
      const doc = new PdfDocument(bytes);
      const form = doc.form;
      for (let i = 0; i < form.count; i++) {
        const field = form.fieldAt(i);
        if (field.name === 'A') {
          field.flatten = true;
          break;
        }
      }
      const out = doc.save();
      doc.destroy();
      this.viewer.load(out, '');
    } catch (e) {
      console.error(e);
    }
  }
  public async flattenSignatureAndReload(): Promise<void> {
    try {
      if (!this.viewer) { return; }
      const blob = await this.viewer.saveAsBlob();
      const bytes = new Uint8Array(await blob.arrayBuffer());
      const doc = new PdfDocument(bytes);
      const form = doc.form;
      let fieldBounds;
      for (let i = 0; i < form.count; i++) {
        const field = form.fieldAt(i);
        if (field.name === 'A') {
          field.flatten = true;
          fieldBounds = field.bounds;
          break;
        }
      }
      const page = doc.getPage(0);
      const annotations = page.annotations;
      for (let i = 0; i < annotations.count; i++) {
        const annot = annotations.at(i);
        if (annot instanceof PdfInkAnnotation) {
          const annotBounds = annot.bounds;
          if (fieldBounds) {
            if (annotBounds.x > fieldBounds.x && annotBounds.y > fieldBounds.y &&
              annotBounds.x + annotBounds.width < fieldBounds.x + fieldBounds.width &&
              annotBounds.y + annotBounds.height < fieldBounds.y + fieldBounds.height
            ) {
              annot.flatten = true;
            }
          }
        }
      }
      const out = doc.save();
      doc.destroy();
      this.viewer.load(out, '');
    } catch (e) {
      console.error(e);
    }
  }
  private createBasePdf(): Uint8Array {
    const doc = new PdfDocument();
    const page = doc.addPage();
    const font = new PdfStandardFont(PdfFontFamily.helvetica, 14);
    const brush = new PdfBrush({ r: 0, g: 0, b: 0 });
    page.graphics.drawString('Agreement (made-up sample)', font, { x: 60, y: 60, width: 400, height: 20 }, brush);
    page.graphics.drawString('Signature A', font, { x: FIELD_A.x, y: FIELD_A.y - 22, width: 200, height: 20 }, brush);
    page.graphics.drawString('Signature B', font, { x: FIELD_B.x, y: FIELD_B.y - 22, width: 200, height: 20 }, brush);
    doc.form.add(new PdfSignatureField(page, 'A', FIELD_A));
    doc.form.add(new PdfSignatureField(page, 'B', FIELD_B));
    const bytes = doc.save();
    doc.destroy();
    return bytes;
  }

  private toBase64(bytes: Uint8Array): string {
    let binary = '';
    for (let i = 0; i < bytes.length; i += 0x8000) {
      binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    }
    return 'data:application/pdf;base64,' + btoa(binary);
  }
}
