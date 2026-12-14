# P5 review — self review + OCR delegate

Feature: sync-upstream-2026-12 | Date: 2026-12-14 | Phase: P5
Base: `e2344af95` | Diff: 1 file mới, `tests/api-integration/activity-single-source.test.ts` (87 dòng)

**Công cụ:** `ocr delegate preview` + `ocr delegate rule` (delegate mode) cho
`tests/api-integration/**`; findings ở `review/p05-ocr.json`.

## Phạm vi

P5 chỉ thêm **một** test hồi quy cho AC-16/BR-11: chứng minh việc bỏ 7 subscriber
trong `activity/index.ts` (upstream `b30be21ed`) không làm mất và không nhân đôi row.
Không sửa code sản phẩm.

## Test làm gì

Fixture: 1 workspace member, 2 project cùng workspace (đích cho move). Bốn mutation
qua HTTP thật, sau mỗi bước đọc `activityTable` của task:

| Bước | Request | Row mong đợi |
|---|---|---|
| tạo task | `POST /api/task/{projectId}` | `created` |
| đổi status | `PUT /api/task/status/{id}` | `status_changed` |
| move | `PUT /api/task/move/{id}` (`destinationProjectId`) | `moved` |
| comment | `POST /api/comment/{id}` | `comment` |

Assert so sánh **multiset type theo từng bước** (`toEqual`, không phải `>= 1`):
subscriber còn sót sẽ tạo row thứ hai cùng type → fail; controller quên ghi trong
transaction → thiếu type → fail. Cuối cùng đúng 4 row, mỗi type 1.

Trước mỗi lần đọc, test `await drainEventWork()`: subscriber cũ ghi row qua tracked
event work (không được await trong `publishEvent`), nên không drain thì row trùng có
thể land **sau** assertion → test xanh giả.

## Negative control (chứng minh test thật sự bắt lỗi)

Đã tạm thêm lại đúng 7 `subscribeToEvent` cũ vào `apps/api/src/activity/index.ts`
rồi chạy test:

```
× expected [ 'created', 'created' ] to deeply equal [ 'created' ]
```

Bỏ 7 subscriber đi → test pass. File nguồn đã khôi phục (`grep -c subscribeToEvent`
= 0, `git diff` rỗng).

## Findings

### Blocker / High / Medium

Không có.

### Low

| # | Vị trí | Chuyện gì | Xử lý |
|---|---|---|---|
| 1 ✅ | `activity-single-source.test.ts` | Chỉ so multiset type, không so thứ tự/actor | Đủ cho AC-16: 4 type khác nhau nên trùng/thiếu đều lộ; thứ tự phụ thuộc `createdAt` trùng ms, actor đã có test khác |
| 2 ✅ | `activity-single-source.test.ts` | Bản đầu có thể đọc trước khi row của subscriber cũ (tracked event work) land → xanh giả | Thêm `await drainEventWork()` trước mỗi lần đọc; negative control ở trên chứng minh bắt được `['created','created']` |
| 3 | toàn `tests/api-integration` | Chỉ chạy file mới + `comment.test.ts`, không chạy 263 file | CI chia 4 shard; local chạy từng file |

## Đã chứng minh

| Bằng chứng | Kết quả |
|---|---|
| `activity-single-source.test.ts` | **1 pass** (Postgres thật, `DATABASE_URL=…kaneo_test`) |
| Negative control: tạm thêm lại 7 subscriber cũ | **fail** `expected ['created','created'] to deeply equal ['created']`; nguồn đã khôi phục |
| `comment.test.ts` (AC-16: `updateComment`/`deleteComment` có `workspaceId`) | **13 pass**, gồm 4 biến thể `PUT`/`DELETE` trên cả `/api/comment` và `/api/activity/comment` |
| `grep -c subscribeToEvent apps/api/src/activity/index.ts` | **0** (AC-16) |
| `vp check` file mới | sạch |

## Để CI

4 shard integration còn lại (262 file), unit web/api, typecheck, build — Fork CI ở G4.

Kết luận: test đúng hướng (fail nếu thừa hoặc thiếu row), không còn finding chặn gate.
