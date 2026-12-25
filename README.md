# English Checkpoint

Ứng dụng học tiếng Anh giao tiếp từ căn bản đến QA/QC, gồm React/Vite, TypeScript, Tailwind, HeroUI, React Query, Express và Supabase PostgreSQL.

## 1. Cài đặt và chạy

Node.js >= 22.12, npm và Git. Frontend/backend chạy local, database dùng Supabase hosted (project ref `gnsaibyigcfrhangvezv`). Windows Application Control hiện chặn Supabase CLI; không tìm cách bỏ qua chính sách hệ thống. Khi CLI được phép chạy, có thể quay lại Docker local-first.

```powershell
npm install
npm run dev
```

- Web: http://localhost:5173 (chuyển tới Dashboard nếu đã đăng nhập, nếu chưa thì tới Login).
- Login: http://localhost:5173/login
- Diagnostics (dev): http://localhost:5173/setup
- API: http://localhost:4000/api/v1/health
- Auth health (dev): http://localhost:4000/api/v1/health/supabase
- Authenticated identity: `GET /api/v1/me` (Bearer access token, ký và xác minh bằng Supabase).

Nếu đã chạy dev server từ Phase 1, dừng và chạy lại để build shared types mới.

## 2. Environment

Vite dùng mode hosted (`apps/web/.env.hosted`), API đọc `apps/api/.env.hosted` (hoặc `DOTENV_CONFIG_PATH`). Tạo từ `.env.example` tương ứng nếu chưa có; điền project URL và publishable key từ [Supabase API Keys](https://supabase.com/dashboard/project/gnsaibyigcfrhangvezv/settings/api-keys). Git ignore `.env`, `.env.*`, trừ `.env.example`.

Phase 2 đăng nhập/JWT không cần secret key hoặc database password. Tuyệt đối không đưa secret key vào frontend, git hoặc chat. Nếu secret key đã bị chia sẻ, chủ dự án cần tạo key mới, thay thế ở backend nếu có rồi thu hồi key cũ trong dashboard. Biến probe cũ không còn được đọc. Không cần thay đổi file env đang sử dụng.

## 3. Phase 1 — đã hoàn tất

- Kết nối API, Supabase Auth và đọc một bản ghi trên hosted từ cả Node.js và React đã được kiểm tra thành công.
- Chủ dự án đã duyệt tạo `public.todos` và một bản ghi thử. SQL lưu tại `supabase/proposals/hosted_connection_probe.sql`.
- Sau khi chủ dự án duyệt xóa, `supabase/proposals/remove_hosted_connection_probe.sql` đã được thực thi qua Dashboard; kết quả `to_regclass('public.todos') is null` là `true`.
- Đã gỡ endpoint/runtime probe và seed/schema thử. Không có bảng nghiệp vụ nào được tạo trong thao tác dọn dẹp.

## 4. Phase 2 — schema, Auth và seed đã áp dụng

Trạng thái triển khai hosted ngày 25/12/2026: chủ dự án đã phê duyệt. Schema 12 bảng / RLS, các cấu hình Auth và seed đã được áp dụng qua Dashboard. Kiểm tra 10/10 số lượng và quyền truy cập khớp dự kiến; 21 policy RLS đúng role và điều kiện sở hữu. Chưa có tài khoản người học để kiểm thử end-to-end. Xem `supabase/proposals/phase2_deployment_status.md` để biết kết quả và bước còn lại.

- `supabase/proposals/phase2_initial_schema.sql`: 12 bảng, RLS, khóa và phân quyền. Nội dung học chỉ đọc với authenticated; dữ liệu riêng theo `auth.uid()`. Đáp án chấm và quyền ghi attempts/review events không cấp cho client. Phần ghi/chấm nâng cao sẽ cần API server theo phase sau.
- `supabase/seed.sql`: 12 tuần, 72 buổi, 98 từ/cụm từ, 77 bài luyện tập/kiểm tra gồm 34 câu MCQ; nguồn giáo trình, lộ trình, theo dõi tiến độ. Seed chỉ upsert dữ liệu nội dung theo ID cố định, không tạo hoặc xóa dữ liệu người học. Bài nghe, mẫu bài và đáp án tham chiếu giữ riêng; quy trình hiển thị/chấm từng kỹ năng và kiểm tra mốc tách chi tiết được triển khai ở phase bài tập.
- `supabase/proposals/phase2_verify.sql`: truy vấn đọc-only kiểm tra số lượng, RLS, grants/policies.
- `supabase/config.toml` và `supabase/proposals/phase2_auth_settings.md`: cấu hình Auth mong muốn, không phải cấu hình đã push. Phải kiểm tra cấu hình hosted hiện có rồi thay đổi đúng các mục đã duyệt.
- Auth web: đăng nhập email/password, quên mật khẩu, đặt mật khẩu mới, đăng xuất, bảo vệ route Dashboard; không có signup công khai. API xác minh JWT dùng `auth.getClaims(token)`, kiểm tra issuer/audience/role/sub. Đọc nội dung học và lưu điểm thực tế sẽ được xây ở các phase tiếp theo.

### Thứ tự áp dụng sau khi duyệt

1. Kiểm tra metadata hosted, bảo đảm không có xung đột tên bảng và schema không thay đổi ngoài dự kiến.
2. Chỉ sau khi chủ dự án đồng ý, thực thi SQL schema và seed (mỗi file có transaction). Nếu lỗi, dừng và kiểm tra; không tự sửa bảng hosted ngoài phạm vi duyệt.
3. Kiểm tra bằng `phase2_verify.sql`, xác nhận số lượng và quyền. RLS end-to-end cần tài khoản test thích hợp.
4. Cấu hình Auth theo các mục được duyệt. Chỉ người quản lý cấp tài khoản; không yêu cầu gửi mật khẩu hoặc key bí mật trong chat. Thử đăng nhập, đăng xuất, route guard, `/me` và luồng email reset ban đầu.

**Migration tracking:** SQL proposal ghi trong codebase, không giả lập migration history khi CLI bị chặn. Khi CLI có thể chạy, liên kết project bằng `npx supabase login`, `npx supabase link --project-ref gnsaibyigcfrhangvezv`. Xin duyệt riêng trước `db pull --remote` (có thể ghi migration history), đồng bộ baseline/schema local rồi preview `db push --dry-run --remote` trước khi xin duyệt deploy. Không push lại SQL đã thực thi. Hosted config/function deploy cũng phải duyệt riêng.

## 5. Phase 3 — Dashboard, lộ trình và chi tiết học

- Người dùng xác nhận đã đăng nhập thành công. Khôi phục mật khẩu và RLS với hai tài khoản thực chưa được kiểm thử.
- React Router bảo vệ nhóm trang `/dashboard`, `/roadmap`, `/roadmap/:lessonCode` và `/roadmap/:lessonCode/:sessionCode`. Dashboard đọc tiến độ thật, gợi ý buổi học tiếp theo; roadmap chia 3 chặng, tìm kiếm/lọc trạng thái; chi tiết hiển thị nhiệm vụ, giáo trình và từ vựng với nút ẩn/hiện nghĩa.
- Node API (`apps/api/src/modules/learning/learning.routes.ts`): `GET /api/v1/learning/roadmap`, `GET /api/v1/learning/lessons/:code`, `PATCH /api/v1/learning/sessions/:code/progress`. Xác thực JWT, chuyển tiếp access token của người học sang Supabase, dùng RLS và lọc `user_id` từ JWT. Không cần service-role key; không đưa bảng đáp án vào response.
- Bắt đầu/hoàn thành buổi là thao tác chủ động; ghi chú và số phút nhập thủ công. Không tự ghi dữ liệu khi chỉ xem nội dung. Hoàn thành ở Phase 3 là tự ghi nhận việc học, không thay thế kết quả bài kiểm tra Phase 4. Flashcards lập lịch, nhật ký lỗi và báo cáo nâng cao thuộc Phase 5.
- API test local trong `apps/api/tests/learning.test.mjs` dùng HTTP fixture và JWT test tự ký; không sử dụng key thật, không ghi hosted. Chạy `npm run test -w @english-checkpoint/api`.
- Không thay đổi schema, RLS, seed hay cấu hình hosted trong Phase 3. Kiểm tra thực tế bằng cách khởi động lại `npm run dev`, đăng nhập, mở lộ trình, học một buổi, ghi chú/số phút và bấm lưu hoàn thành (chỉ khi muốn lưu tiến độ thật).

## 6. Kiểm tra code

```powershell
npm run lint
npm run typecheck
npm run build
```

MCP: `https://mcp.supabase.com/mcp?project_ref=gnsaibyigcfrhangvezv`. Connector cần đúng organization của project. Dashboard: https://supabase.com/dashboard/project/gnsaibyigcfrhangvezv.

## 7. Phase 4 - Bài tập và checkpoint

- Route: `/exercises` (lọc kỹ năng, tuần, buổi, trạng thái), `/exercises/:exerciseId` (đề, thực hành, nộp, kết quả, lịch sử 30 lần gần nhất), `/checkpoints` (đầu vào, tuần 4, tuần 8, tuần 12). Có liên kết từ Dashboard và buổi học.
- API: GET `/api/v1/exercises`, GET `/api/v1/exercises/:id`, GET `/api/v1/exercises/:id/listening-script`, POST `/api/v1/exercises/:id/attempts`, GET `/api/v1/exercises/:id/attempts/:attemptId`. JWT bắt buộc; dữ liệu đọc qua RLS; attempt luôn gắn user_id lấy từ JWT đã xác minh. Không cấp quyền ghi attempt hoặc quyền đọc bảng đáp án cho browser.
- Để chấm và lưu bài: chủ dự án tạo **secret key mới** tại [Supabase API Keys](https://supabase.com/dashboard/project/gnsaibyigcfrhangvezv/settings/api-keys), điền vào `SUPABASE_SECRET_KEY=` trong **apps/api/.env.hosted** rồi khởi động lại dev server. Không điền vào Vite, không gửi key qua chat, thu hồi key đã chia sẻ sau khi thay thế. Không cần database password. Thiếu key: vẫn xem được đề và lịch sử; chức năng nộp và đọc kịch bản nghe bị vô hiệu hóa.
- Server kiểm tra trắc nghiệm, chấm theo đáp án gốc và lưu giải thích sau khi nộp; xác thực điểm tự chấm rubric và lưu bài thực hành. request_id chống trùng trong trường hợp retry. Không chấm tự động phát âm/nội dung tự luận; bản ghi nói chỉ phát lại trong trình duyệt, không upload. Bài nghe có kịch bản riêng dùng speechSynthesis; bài không có script tách riêng dùng nguồn/người đọc ghi trong đề.
- Checkpoint tính trạng thái đã có lần nộp theo từng bài, điểm quiz và điểm tự đánh giá riêng biệt; chưa xác định đạt trình độ/đạt chuẩn toàn bộ kỹ năng. Không tự đánh dấu buổi học hoàn thành khi nộp bài. Nội dung không có đáp án tham chiếu vẫn lưu được thực hành.
- Kiểm thử local: `npm run test -w @english-checkpoint/api` với toàn bộ 77 exercises, 68 answer_keys, 34 câu hỏi trắc nghiệm và HTTP fixture giả lập Supabase. Không có thay đổi schema, RLS, seed hay config hosted. Bài làm thực tế chỉ tạo khi người học chủ động bấm Nộp bài.

## 8. Phase 5 - Flashcards, lịch ôn SRS, bản nháp, nhật ký và thống kê

- SRS v0.1 (FR-06): người học thêm từ vào lịch ôn ở D0; thẻ đến hạn lần đầu D1. Nhớ: D1 → D3 → D7 → D14 → hoàn thành; ngày tiếp theo là ngày muộn hơn giữa mốc gốc và ngày mai. Chưa nhớ: giữ mốc, hẹn ngày mai. Ngày theo Asia/Ho_Chi_Minh. Không đánh giá thẻ trước hạn; request_id chống trùng, expected_updated_at chống ghi từ màn hình lỗi thời.
- Phase 5 SQL đã được chủ dự án duyệt và chạy qua SQL Editor hosted ngày 25/12/2026. File `supabase/proposals/phase5_review_and_journal.sql` thêm `review_states.started_on`, `error_logs.review_on` và hai RPC invoker `english_add_review_card`, `english_review_card`. Đã xác minh 2 cột tồn tại (started_on NOT NULL; review_on nullable), 2 RPC tồn tại, anon/authenticated không có EXECUTE, service_role có EXECUTE. Trước áp dụng review_states có 0 dòng, nên không cần backfill dữ liệu cũ. Không xóa bảng, không đổi RLS, không deploy config/Edge Functions. Migration history CLI chưa đồng bộ (CLI bị Application Control chặn; MCP project trả permission denied). Không push lại SQL này. Kiểm tra chỉ đọc: `supabase/proposals/phase5_verify.sql`.
- RPC ghi review_states và review_events trong cùng transaction, khóa theo user và kiểm soát request_id. Backend nhận user từ JWT đã xác minh, quyền thực thi RPC chỉ ở server secret key Phase 4. Các lượt đọc đi qua RLS. Không cần cấu hình key mới.
- Các route web: `/flashcards` (thêm thẻ, ôn đến hạn, lật, nghe từ, Nhớ/Chưa nhớ, lọc tuần, trạng thái); `/journal` (lỗi sai, câu sửa, loại lỗi, lý do, ngày kiểm lại, đã sửa/chưa sửa, bản nháp); `/statistics` (tiến độ tuần, số phút, tỷ lệ câu trắc nghiệm đúng ở lần nộp gần nhất, bài theo kỹ năng, hoạt động ôn 7 ngày, checkpoint và lỗi cần ôn). Dashboard có số thẻ đến hạn và lỗi chưa sửa; tiếp tục buổi học gần nhất đang học.
- API: GET `/api/v1/reviews`, POST `/api/v1/reviews/:cardId/enroll`, POST `/api/v1/reviews/:cardId/grade`; GET `/api/v1/journal`, POST `/api/v1/journal/errors`, PATCH `/api/v1/journal/errors/:id`, GET/PUT `/api/v1/journal/drafts/:exerciseId`. Bản nháp tự lưu theo thao tác bấm Lưu bản nháp của người học (nội dung text thực hành, chưa lưu audio hoặc rubric dở dang). Mở bản nháp bằng nút Mở bản nháp. Chỉ lỗi gần nhất (tối đa 100) hiển thị trong nhật ký, số lượng tổng/chưa sửa dùng count trên server.
- Kiểm thử API local bằng HTTP fixture với hai tài khoản và test lịch ngày Việt Nam, retry, sở hữu bản nháp và lỗi. Lint, typecheck, production build và 6 tests đã pass. Không tạo review/event/lỗi/bản nháp thử nghiệm trên hosted; chỉ xác minh metadata. Cần thử luồng thực với tài khoản người học: thêm một thẻ, tải lại, kiểm tra mốc D1, ôn ngày hôm sau; lưu/mở lại bản nháp, ghi một lỗi và đổi trạng thái, xem thống kê. Phần đánh giá nói/viết vẫn là tự chấm. Checkpoint chỉ hiển thị số bài đã nộp, còn thiếu dữ liệu cấu trúc để xác định đạt/cần ôn theo toàn bộ tiêu chí FR-05; bổ sung trong giai đoạn nghiệm thu.

## 9. Phase 6 — tiêu chí checkpoint và chuẩn bị production

- API `GET /api/v1/checkpoints` xác minh JWT, đọc lần nộp gần nhất của chính người học theo RLS và chỉ trả tiêu chí/trạng thái, không trả nội dung bài làm hay đáp án. Không cần migration mới: chỉ số tự đánh giá nằm trong JSON `attempts.response.assessment`. Không cập nhật/xóa lần nộp cũ. Bài cũ thiếu số liệu hiển thị Chờ đủ bài; mở lịch sử và chọn Bổ sung tự đánh giá để lưu lần nộp mới.
- Đầu vào: đề xuất tuần 1, ôn tuần 1–4 hoặc tuần 5. Để vào tuần 5 cần đủ bài đầu vào, quiz ≥8/10, nghe ≥9/10, nói ≥30 giây và rubric ≥6/8, chốt lịch đúng ngày/giờ/múi giờ ở tuần 4. Thiếu tiêu chí nâng cao thì chưa khuyến nghị bỏ qua tuần 1–4.
- Tuần 4: nói 45–60 giây, rubric ≥6/8, nghe ≥9/10, đúng ngày/giờ/múi giờ. Tuần 8: nói 60–90 giây, rubric ≥6/8, chính xác 2/2, phân loại ≥4/5. Tuần 12: thân email 80–120 từ và nói 120–180 giây, mỗi bài rubric ≥6/8 và chính xác 2/2, xác nhận trạng thái lô còn chờ xem xét. Các chỉ số nói/nghe/chốt lịch do người học tự đối chiếu, không phải đánh giá AI; đếm từ email tại backend (nhập tiêu đề, lời chào, ký tên trên dòng riêng).
- Phần nghe dùng kịch bản seed riêng hoặc trích đoạn đọc đầu tiên được xác định trước của bài đầu vào/tuần 4; không gửi bảng đáp án trước lần nộp. Frontend phân tải từng trang, bỏ stylesheet HeroUI không được sử dụng (giữ dependency nếu dùng sau), tách SDK Supabase thành chunk riêng.
- Kiểm tra trên fixture, không ghi dữ liệu thử lên hosted. Kết quả thực tế cần người học đăng nhập và tự nộp bài; không phải chứng nhận năng lực. Bản nháp vẫn chỉ lưu nội dung text.

### Chạy development (như cũ)

```powershell
npm run dev
```

### Production một service Node.js, chưa deploy

Build trên Node.js >=22.12.0. Đặt biến build-time **public** `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_API_URL=/api/v1` trong môi trường build của nhà cung cấp, không đưa secret vào bất kỳ biến VITE nào.

```bash
npm ci
npm run build:production
npm start
```

Thiết lập runtime riêng (trên hosting):

| Biến | Giá trị |
| --- | --- |
| NODE_ENV | production |
| HOST | 0.0.0.0 |
| SERVE_WEB | true |
| PORT | Cổng do nền tảng cấp hoặc 4000 |
| CLIENT_URL | Origin HTTPS chính xác của ứng dụng (không có dấu / cuối) |
| SUPABASE_URL | URL project |
| SUPABASE_PUBLISHABLE_KEY | Publishable key |
| SUPABASE_SECRET_KEY | Secret key chỉ ở runtime Node, không dùng ở frontend/build |

Node phục vụ web build và API cùng origin, hỗ trợ truy cập thẳng các route SPA, trả JSON cho lỗi API, no-store cho API và trang HTML, cache các asset có hash. CSP cho phép kết nối Supabase và phát lại audio blob cục bộ. Production không tự đọc file .env.hosted trừ khi chủ dự án đặt DOTENV_CONFIG_PATH.

Sau khi build, chạy `npm run test:production` để kiểm tra local bằng server tạm và không dùng thông tin bí mật hoặc truy vấn hosted. Phase 6 đã pass lint, typecheck, 9/9 API tests, production build và production smoke test; xác minh route guard trên trình duyệt khi chưa đăng nhập. Chưa kiểm thử giao diện checkpoint bằng tài khoản thật ở phase này.

Chưa có URL production hoặc hosting được duyệt. Trước khi triển khai thật: xác nhận nền tảng và domain, xem trước Auth Site URL và redirect URL `https://<domain>/reset-password`, xin phê duyệt riêng trước mọi thay đổi config hosted. Không cần sửa database Phase 6. Không đưa secret đã từng chia sẻ vào production; sau khi thay bằng key mới ở backend, thu hồi key cũ trong dashboard.

## 10. Phase 7.1 — Triển khai hai project Vercel từ cùng repository

Chọn Root Directory `apps/api` (Express) và `apps/web` (Vite) ở hai project Vercel, giữ bật **Include source files outside of the Root Directory in the Build Step**. Cả hai app phụ thuộc `packages/shared` và lockfile ở root repository. Không deploy riêng từng thư mục thiếu workspace files.

Các file `apps/api/vercel.json` và `apps/web/vercel.json` quy định:

| Setting | Backend | Frontend |
| --- | --- | --- |
| Install Command | `npm ci --include=dev` | `npm ci --include=dev` |
| Build Command | `npm run build` | `npm run build:production` |
| Framework Preset | Express | Vite |
| Output Directory | `dist` | `dist` |

Lỗi `tsc: command not found` xảy ra khi dependency TypeScript (devDependency) không được cài, thường do đặt `NODE_ENV=production` khi chạy npm install. Giữ TypeScript ở devDependencies của từng workspace, cài bằng `--include=dev` và commit lockfile cập nhật. Mỗi app tự build shared trước khi biên dịch. Không cần cài TypeScript global. Vercel import default Express app từ `apps/api/src/app.ts`; frontend có SPA rewrite để tải lại route React Router.

Nếu log Backend báo `No entrypoint found in output directory: "Automatic"`, Vercel đang hiểu Automatic là tên thư mục thật. Không nhập chữ Automatic vào Output Directory. Backend biên dịch sang `apps/api/dist/app.js`; cấu hình `apps/api/vercel.json` cố định `outputDirectory: "dist"` (tương đối với Root Directory `apps/api`) để chọn entrypoint đã biên dịch. Trong Dashboard chọn `dist` hoặc tắt override để dùng cấu hình trong repo.

- Backend: `NODE_ENV=production`, `SERVE_WEB=false`, `CLIENT_URL` = HTTPS origin của frontend (không dấu / cuối), `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY` (Secret, chỉ backend). Không cần `PORT`, `HOST`, database password hoặc `DATABASE_URL`.
- Frontend: `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_API_URL` = HTTPS URL của backend + `/api/v1`. Không đặt secret trong biến VITE. Sau khi sửa env, redeploy project.
- Push các thay đổi source, cấu hình và `package-lock.json`; không đưa `.env.hosted`, `.env.local`, `.vercel/` hoặc `node_modules/` lên Git. Redeploy không dùng build cache cũ nếu lần trước cài thiếu devDependencies.
- Kiểm tra backend qua `/api/v1/health`; frontend bằng đăng nhập, reload `/checkpoints`, nộp bài và reset mật khẩu. Phần cấu hình redirect Auth trên hosted Supabase vẫn yêu cầu duyệt riêng.
