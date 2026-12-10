# 0002: OOXML Conditional Formatting Element Order

- Status: accepted
- Date: 2026-12-10

## Context

Exported exam `.xlsx` files triggered Excel's file recovery prompt ("We found a problem with some content...") and opened as blank sheets after recovery on Windows Excel or hung on Microsoft 365 mobile. `WorkbookDecoration.patch` inserted `<conditionalFormatting>` immediately after `</sheetData>`, placing it before `<mergeCells>` written by `kexcel-android`.

## Decision

Insert `<conditionalFormatting>` immediately after `</mergeCells>` when `</mergeCells>` is present in `xl/worksheets/sheet1.xml`, falling back to after `</sheetData>` only when no merged cells exist.

## Alternatives considered

- Stripping conditional formatting from exported workbooks: rejected because bold-italic highlighting of `Fail` rows is an expected formatting feature.

## Consequences

- `xl/worksheets/sheet1.xml` conforms to the `CT_Worksheet` element sequence (`sheetData` → `mergeCells` → `conditionalFormatting` → `drawing`).
