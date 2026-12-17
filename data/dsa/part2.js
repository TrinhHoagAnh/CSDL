window.DSA_SECTIONS = window.DSA_SECTIONS || [];

window.DSA_SECTIONS.push({
  id: 'part2',
  navNum: '2',
  navTitle: 'Bài toán tối ưu (NC/TL/QHĐ)',
  navSub: 'Nhánh cận, Tham lam, Quy hoạch động',
  badge: 'Phần 2 / 5 · Đề thi INT1306',
  title: 'Phần 2: Các thuật toán cho Bài toán tối ưu (Nhánh cận / Tham lam / Quy hoạch động)',
  description:
    'Đây là phần phân loại điểm 8–9+. Đề thi sẽ chọn 1 trong 3 hướng: Nhánh cận (khi N ≤ 15–20), Tham lam (chọn tối ưu cục bộ bằng sort hoặc Min-Heap), hoặc Quy hoạch động (Cái túi 0/1, LIS, LCS, Bậc thang, Tổng bằng S).',
  chips: ['Nhánh cận (TSP)', 'Tham lam (Min-Heap / Sort)', 'DP: Cái túi 0/1', 'DP: LIS & LCS'],
  theoryBlocks: [
    {
      title: '1. Nhánh cận (Branch & Bound) — Quay lui + Hàm ước lượng cắt nhánh',
      tag: 'N ≤ 15..20 · Tối ưu chính xác',
      html: `
        <p><strong>Bản chất:</strong> Nhánh cận thực chất là <strong>Quay lui đi tìm giá trị tốt nhất (Min/Max)</strong>, cộng thêm một <strong>hàm ước lượng cận (Bound)</strong> để vứt bỏ sớm những nhánh chắc chắn không thể phá kỷ lục <code>best</code> hiện tại.</p>
        <ul>
          <li><strong>Bài toán tìm MIN (như Người du lịch TSP):</strong> Ước lượng <em>cận dưới</em> <code>g</code> (chi phí tối thiểu có thể đạt được nếu đi tiếp nhánh này). Nếu <code>g &gt;= best</code> ⇒ <strong>cắt nhánh ngay!</strong></li>
          <li><strong>Bài toán tìm MAX (như Cái túi nhánh cận):</strong> Ước lượng <em>cận trên</em> <code>g</code> (giá trị tối đa có thể đạt nếu nhét thêm đồ có đơn giá <code>v/w</code> cao nhất). Nếu <code>g &lt;= best</code> ⇒ <strong>cắt nhánh ngay!</strong></li>
        </ul>
      `,
      codeCaption: 'Sự khác biệt duy nhất giữa Quay lui thường và Nhánh cận nằm ở 1 dòng cắt nhánh',
      cpp: `void branchAndBound(int step, int curCost) {
    // DÒNG VÀNG CỦA NHÁNH CẬN:
    // Ước lượng lạc quan nhất (cận dưới) vẫn không thắng nổi kỷ lục -> CẮT!
    int lowerBound = curCost + (n - step + 1) * minEdgeCost;
    if (lowerBound >= bestAns) return;

    if (step == n) {
        bestAns = min(bestAns, curCost + costBackToStart);
        return;
    }
    for (int next : candidates) {
        // Thử đi tiếp nhánh này...
    }
}`,
      python: `def branch_and_bound(step, cur_cost):
    global best_ans
    # DÒNG VÀNG CỦA NHÁNH CẬN:
    # Nếu ngay cả kịch bản tốt nhất (cận dưới) cũng >= best_ans -> CẮT NHÁNH!
    lower_bound = cur_cost + (n - step + 1) * min_edge_cost
    if lower_bound >= best_ans:
        return

    if step == n:
        best_ans = min(best_ans, cur_cost + cost_back_to_start)
        return
    for nxt in candidates:
        # Thử đi tiếp nhánh này...
        pass`
    },
    {
      title: '2. Tham lam (Greedy) — Chọn tốt nhất trước mắt & Khi nào Tham lam SAI?',
      tag: 'O(N log N) · Sort hoặc Heap',
      html: `
        <p><strong>Bản chất:</strong> Ở mỗi bước, ta chọn ngay phương án trông <em>tốt nhất cục bộ</em> (nhỏ nhất, lớn nhất, kết thúc sớm nhất) và <strong>không bao giờ quay lại sửa quyết định</strong>.</p>
        <ul>
          <li><strong>2 công cụ ruột của Tham lam:</strong>
            <ol>
              <li><strong>Sắp xếp (Sort) 1 lần rồi duyệt:</strong> Sắp xếp công việc (sort theo thời gian <em>kết thúc</em> tăng dần), đổi tiền Việt Nam (sort mệnh giá giảm dần).</li>
              <li><strong>Priority Queue / Min-Heap:</strong> Khi các phần tử thay đổi liên tục sau mỗi bước gộp (VD: Nối dây — luôn lấy 2 dây ngắn nhất).</li>
            </ol>
          </li>
          <li><strong>⚠️ Cảnh giác — Khi nào Tham lam SAI?</strong> Xét bài Đổi tiền với mệnh giá <code>{1, 3, 4}</code> cần đổi <code>S = 6</code>: Tham lam chọn tờ lớn nhất là <code>4 + 1 + 1</code> (3 tờ — <strong>SAI</strong>), trong khi tối ưu là <code>3 + 3</code> (2 tờ)! Khi có ví dụ phản chứng như vậy ⇒ <strong>phải chuyển sang Quy hoạch động!</strong></li>
        </ul>
      `,
      codeCaption: 'Minh họa Tham lam Sort kinh điển: Sắp xếp công việc (Activity Selection) chọn nhiều việc nhất',
      cpp: `// Mỗi công việc là cặp {start, finish}
// BÍ QUYẾT: Sort theo thời gian KẾT THÚC tăng dần (kết thúc càng sớm càng tốt!)
sort(jobs.begin(), jobs.end(), [](auto& a, auto& b) {
    return a.second < b.second;
});

int count = 0, lastEnd = -1;
for (auto [s, f] : jobs) {
    if (s >= lastEnd) {     // Không chồng lấn với việc vừa chọn
        count++;
        lastEnd = f;        // Chốt việc này, cập nhật mốc kết thúc
    }
}`,
      python: `# Mỗi công việc là tuple (start, finish)
# BÍ QUYẾT: Sort theo thời gian KẾT THÚC tăng dần!
jobs.sort(key=lambda x: x[1])

count = 0
last_end = -1
for s, f in jobs:
    if s >= last_end:       # Không bị trùng giờ với việc trước
        count += 1
        last_end = f        # Chọn ngay và cập nhật mốc kết thúc`
    },
    {
      title: '3. Quy hoạch động (Dynamic Programming) — Hiểu tận gốc Duyệt ngược 1D',
      tag: 'Bảng phương án · Tối ưu bộ nhớ',
      html: `
        <p><strong>Bản chất:</strong> Thay vì giải đi giải lại các bài toán con giống nhau (như đệ quy Fibo tốn O(2<sup>N</sup>)), ta <strong>lưu kết quả bài toán con vào bảng <code>dp[]</code></strong> rồi tính bài toán lớn từ các ô đã có sẵn.</p>
        <p style="margin-top:6px;"><strong>Tại sao trong Cái túi 0/1 (mỗi vật chọn tối đa 1 lần), dùng mảng 1 chiều <code>dp[w]</code> BẮT BUỘC phải duyệt ngược <code>w</code> từ <code>V → a[i]</code>?</strong> Hãy xem bảng chạy tay với 1 đồ vật có trọng lượng <code>w = 3</code>, giá trị <code>v = 4</code> và sức chứa túi <code>V = 6</code>:</p>
      `,
      visualTitle: '📊 Bảng chạy tay: So sánh Duyệt XUÔI (SAI) vs Duyệt NGƯỢC (ĐÚNG) với 1 vật (w=3, v=4), V=6',
      visualHtml: `
        <table class="trace-table">
          <thead>
            <tr><th>Cách duyệt</th><th><code>dp[0]</code></th><th><code>dp[1]</code></th><th><code>dp[2]</code></th><th><code>dp[3]</code></th><th><code>dp[4]</code></th><th><code>dp[5]</code></th><th><code>dp[6]</code></th><th>Kết luận</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>Ban đầu</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>Chưa chọn vật nào</td>
            </tr>
            <tr>
              <td><strong>Duyệt XUÔI</strong> (<code>3 → 6</code>)</td><td>0</td><td>0</td><td>0</td><td class="hl-cell">4</td><td>4</td><td>4</td><td class="hl-warn">8 (SAI!)</td><td>Ở <code>w=6</code> nó lấy <code>dp[3]+4 = 8</code> ⇒ <strong>dùng vật này 2 lần!</strong></td>
            </tr>
            <tr>
              <td><strong>Duyệt NGƯỢC</strong> (<code>6 → 3</code>)</td><td>0</td><td>0</td><td>0</td><td class="hl-green">4</td><td>4</td><td>4</td><td class="hl-green">4 (ĐÚNG!)</td><td>Ở <code>w=6</code>, <code>dp[3]</code> vẫn là <code>0</code> (cũ) ⇒ mỗi vật dùng <strong>đúng 1 lần</strong>!</td>
            </tr>
          </tbody>
        </table>
      `,
      codeCaption: 'So sánh trực tiếp công thức DP 2 chiều gốc vs DP 1 chiều tối ưu (Cái túi 0/1)',
      cpp: `// Cách 1: DP 2 chiều (dễ hiểu nhất, tốn O(N * V) bộ nhớ)
// dp[i][w] = giá trị max khi xét i vật đầu, sức chứa w
for (int i = 1; i <= n; i++)
    for (int w = 0; w <= V; w++) {
        dp[i][w] = dp[i - 1][w];                      // Không chọn vật i
        if (w >= a[i])
            dp[i][w] = max(dp[i][w], dp[i - 1][w - a[i]] + c[i]); // Chọn vật i
    }

// Cách 2: Nén xuống 1 chiều O(V) -> chỉ cần duyệt NGƯỢC w từ V về a[i]!
for (int i = 1; i <= n; i++)
    for (int w = V; w >= a[i]; w--)
        dp1D[w] = max(dp1D[w], dp1D[w - a[i]] + c[i]);`,
      python: `# Cách 1: DP 2 chiều (dễ hình dung bảng phương án)
# dp[i][w] = giá trị max khi xét i vật đầu, sức chứa w
for i in range(1, n + 1):
    for w in range(V + 1):
        dp[i][w] = dp[i - 1][w]                       # Không chọn vật i
        if w >= a[i]:
            dp[i][w] = max(dp[i][w], dp[i - 1][w - a[i]] + c[i])

# Cách 2: Nén xuống 1 chiều O(V) -> BẮT BUỘC duyệt NGƯỢC w từ V về a[i]!
for i in range(1, n + 1):
    for w in range(V, a[i] - 1, -1):
        dp1D[w] = max(dp1D[w], dp1D[w - a[i]] + c[i])`
    }
  ],
  problems: [
    {
      id: 'p2-tsp-bnb',
      title: 'Bài 2.1 (Nhánh cận kinh điển): Bài toán Người du lịch (TSP)',
      recommended: 'cpp',
      recommendText: '⚡ Bắt buộc ưu tiên C++ (Python dễ TLE)',
      complexity: 'O(N!) có cắt nhánh · N ≤ 15',
      meaning:
        'Có N thành phố (1..N) và ma trận chi phí C[i][j]. Xuất phát từ thành phố 1, đi qua mỗi thành phố đúng 1 lần rồi quay về 1 sao cho tổng chi phí nhỏ nhất.',
      howItWorks: [
        '<strong>Bước 1:</strong> Tìm chi phí cạnh nhỏ nhất khác 0 trên toàn ma trận: <code>cmin = min(C[i][j])</code>.',
        '<strong>Bước 2:</strong> Tại bước thứ <code>k</code> (đang đứng ở thành phố <code>u</code>, đã tốn <code>cost</code>), còn <code>n - k + 1</code> cạnh nữa phải đi (kể cả cạnh quay về 1).',
        '<strong>Bước 3 (Hàm cận dưới):</strong> Ước lượng chi phí tốt nhất có thể đạt được của nhánh này là <code>g = cost + (n - k + 1) * cmin</code>. Nếu <code>g >= best</code> thì <strong>cắt bỏ toàn bộ nhánh</strong> (<code>return</code> ngay)!',
        '<strong>Bước 4:</strong> Khi <code>k == n</code>, cập nhật <code>best = min(best, cost + C[u][1])</code>.'
      ],
      langNote:
        'Nhánh cận bản chất là duyệt cây đệ quy rất sâu. C++ chạy nhanh gấp ~30 lần Python nên gần như chắc chắn AC với N = 15, trong khi Python có thể TLE ở các test ma trận đều nhau (ít cắt nhánh).',
      cpp: `#include <bits/stdc++.h>
using namespace std;

int n;
int C[20][20];
bool visited[20];
int cmin = 1e9, best = 1e9;

void Try(int k, int u, int curCost) {
    // Cắt nhánh: cận dưới >= kỷ lục hiện tại -> dừng ngay
    if (curCost + (n - k + 1) * cmin >= best) return;

    if (k == n) {
        best = min(best, curCost + C[u][1]);
        return;
    }

    for (int v = 2; v <= n; v++) {
        if (!visited[v]) {
            visited[v] = true;
            Try(k + 1, v, curCost + C[u][v]);
            visited[v] = false;
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            cin >> C[i][j];
            if (i != j && C[i][j] > 0) cmin = min(cmin, C[i][j]);
        }
    }
    visited[1] = true;
    Try(1, 1, 0);
    cout << best << '\\n';
}`,
      python: `import sys
sys.setrecursionlimit(10**6)

def solve():
    data = sys.stdin.read().split()
    if not data: return
    n = int(data[0])
    C = [[0] * (n + 1) for _ in range(n + 1)]
    cmin = 10**9
    idx = 1
    for i in range(1, n + 1):
        for j in range(1, n + 1):
            val = int(data[idx]); idx += 1
            C[i][j] = val
            if i != j and val > 0 and val < cmin:
                cmin = val

    visited = [False] * (n + 1)
    visited[1] = True
    best = 10**9

    def branch_bound(k, u, cur_cost):
        nonlocal best
        # Đánh giá cận dưới để cắt nhánh
        if cur_cost + (n - k + 1) * cmin >= best:
            return
        if k == n:
            total = cur_cost + C[u][1]
            if total < best:
                best = total
            return
        for v in range(2, n + 1):
            if not visited[v]:
                visited[v] = True
                branch_bound(k + 1, v, cur_cost + C[u][v])
                visited[v] = False

    branch_bound(1, 1, 0)
    print(best)

if __name__ == '__main__':
    solve()`,
      pitfalls: [
        'Quên tính cạnh quay về thành phố 1 ở cận dưới (số cạnh còn lại là <code>n - k + 1</code> chứ không phải <code>n - k</code>).',
        'Nếu đề có nhiều bộ test, bắt buộc reset <code>cmin = 1e9</code>, <code>best = 1e9</code>, và mảng <code>visited</code>.',
        'Nếu đề cho đồ thị không đầy đủ (có cạnh <code>C[u][v] == 0</code> nghĩa là không có đường đi), nhớ kiểm tra thêm điều kiện <code>C[u][v] > 0</code> trước khi đi!'
      ]
    },
    {
      id: 'p2-greedy-rope',
      title: 'Bài 2.2 (Tham lam kinh điển): Nối dây chi phí nhỏ nhất (Min-Heap)',
      recommended: 'both',
      recommendText: 'Cả 2 đều siêu gọn & nhanh (O(N log N))',
      complexity: 'O(N log N)',
      meaning:
        'Cho N sợi dây có độ dài A[i]. Mỗi lần nối 2 sợi dây dài X và Y tốn chi phí X + Y và tạo ra sợi dây mới dài X + Y. Tìm tổng chi phí nhỏ nhất để nối tất cả thành 1 sợi dây duy nhất (nếu đề hỏi mod 10⁹+7 thì lấy dư ở mỗi bước).',
      howItWorks: [
        '<strong>Trực giác tham lam:</strong> Sợi dây nào được nối sớm sẽ bị cộng lặp lại nhiều lần về sau. Do đó, tại mỗi bước ta luôn phải chọn <strong>2 sợi dây ngắn nhất hiện có</strong> để nối với nhau!',
        '<strong>Cấu trúc dữ liệu:</strong> Dùng <strong>Min-Heap</strong> (<code>priority_queue&lt;ll, vector&lt;ll&gt;, greater&lt;ll&gt;&gt;</code> trong C++, hoặc <code>heapq</code> trong Python).',
        '<strong>Vòng lặp:</strong> Chừng nào heap còn ≥ 2 phần tử: lấy 2 phần tử nhỏ nhất <code>x, y</code>, cộng <code>x + y</code> vào <code>totalCost</code>, rồi đẩy sợi dây mới <code>x + y</code> trở lại heap.'
      ],
      langNote:
        'Python cực kỳ sướng ở bài này vì <code>heapq</code> mặc định là Min-Heap sẵn (không cần viết <code>greater&lt;ll&gt;</code> dài dòng như C++), và nếu đề KHÔNG lấy modulo thì tổng chi phí có thể vượt <code>long long</code> -> Python không bao giờ tràn số!',
      cpp: `#include <bits/stdc++.h>
using namespace std;
using ll = long long;
const ll MOD = 1e9 + 7;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int T; cin >> T;
    while (T--) {
        int n; cin >> n;
        priority_queue<ll, vector<ll>, greater<ll>> pq;
        for (int i = 0; i < n; i++) {
            ll x; cin >> x;
            pq.push(x);
        }
        ll total = 0;
        while (pq.size() > 1) {
            ll x = pq.top(); pq.pop();
            ll y = pq.top(); pq.pop();
            ll merged = (x + y) % MOD; // Bỏ "% MOD" nếu đề không yêu cầu mod
            total = (total + merged) % MOD;
            pq.push(merged);
        }
        cout << total << '\\n';
    }
}`,
      python: `import sys, heapq
MOD = 10**9 + 7

def solve():
    data = sys.stdin.read().split()
    if not data: return
    idx = 0
    T = int(data[idx]); idx += 1
    out = []

    for _ in range(T):
        n = int(data[idx]); idx += 1
        pq = [int(data[idx + i]) for i in range(n)]
        idx += n
        heapq.heapify(pq) # Xây Min-Heap trong O(N)

        total = 0
        while len(pq) > 1:
            x = heapq.heappop(pq)
            y = heapq.heappop(pq)
            merged = (x + y) % MOD # Bỏ % MOD nếu đề không yêu cầu mod
            total = (total + merged) % MOD
            heapq.heappush(pq, merged)

        out.append(str(total))

    sys.stdout.write('\\n'.join(out))

if __name__ == '__main__':
    solve()`,
      pitfalls: [
        '<strong>Cạm bẫy kinh điển ở bài Nối dây có MOD:</strong> Đề PTIT có 2 bản — <em>Nối dây 1</em> (không mod, dùng <code>long long</code>) và <em>Nối dây 2</em> (mod 10⁹+7, chú ý lấy dư cả <code>merged</code> khi đẩy vào heap theo đúng yêu cầu đề).',
        '<strong>Bài Tham lam kinh điển số 2 — Sắp xếp công việc (Activity Selection):</strong> Cho N công việc <code>(start, finish)</code>, chọn nhiều việc nhất không chồng lấn. Cách làm: <strong>Sort theo thời gian kết thúc <code>finish</code> tăng dần</strong>, luôn chọn công việc kết thúc sớm nhất có <code>start >= lastFinish</code>.'
      ]
    },
    {
      id: 'p2-dp-knapsack',
      title: 'Bài 2.3 (Quy hoạch động kinh điển): Cái túi 0/1 (0/1 Knapsack)',
      recommended: 'cpp',
      recommendText: '⚡ Khuyên dùng C++ khi N×W lớn',
      complexity: 'O(N × W) thời gian · O(W) bộ nhớ',
      meaning:
        'Có N đồ vật, vật thứ i có trọng lượng A[i] và giá trị C[i]. Cái túi chứa tối đa trọng lượng V. Chọn một số đồ vật (mỗi vật tối đa 1 lần) sao cho tổng trọng lượng ≤ V và tổng giá trị lớn nhất.',
      howItWorks: [
        '<strong>Trạng thái 1 chiều tối ưu:</strong> <code>dp[w]</code> = giá trị lớn nhất có thể đạt được khi dùng sức chứa đúng (hoặc tối đa) <code>w</code>.',
        '<strong>Công thức chuyển trạng thái:</strong> Với mỗi đồ vật <code>i</code>, duyệt ngược <code>w</code> từ <code>V</code> xuống <code>A[i]</code>:<br/><code>dp[w] = max(dp[w], dp[w - A[i]] + C[i])</code>.',
        '<strong>Tại sao PHẢI duyệt ngược?</strong> Vì khi tính <code>dp[w]</code>, ta cần giá trị <code>dp[w - A[i]]</code> của <em>lượt trước</em> (chưa chọn vật <code>i</code>). Nếu duyệt xuôi, <code>dp[w - A[i]]</code> đã bị cập nhật ở lượt hiện tại ⇒ thành bài toán chọn vô hạn lần (Unbounded Knapsack)!'
      ],
      langNote:
        'Nếu N = 1000, V = 1000 (10⁶ phép tính), Python vẫn AC nếu tối ưu nhưng hơi sát giới hạn 1s khi có nhiều test T. C++ chạy 10⁶ phép tính chỉ mất ~0.005s nên cực kỳ an toàn!',
      cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int T; cin >> T;
    while (T--) {
        int n, V;
        cin >> n >> V;
        vector<int> a(n), c(n);
        for (int i = 0; i < n; i++) cin >> a[i]; // Trọng lượng
        for (int i = 0; i < n; i++) cin >> c[i]; // Giá trị

        vector<int> dp(V + 1, 0);
        for (int i = 0; i < n; i++) {
            // BẮT BUỘC duyệt ngược từ V về a[i] (mỗi vật dùng tối đa 1 lần)
            for (int w = V; w >= a[i]; w--) {
                dp[w] = max(dp[w], dp[w - a[i]] + c[i]);
            }
        }
        cout << dp[V] << '\\n';
    }
}`,
      python: `import sys

def solve():
    data = sys.stdin.read().split()
    if not data: return
    idx = 0
    T = int(data[idx]); idx += 1
    out = []

    for _ in range(T):
        n = int(data[idx]); V = int(data[idx + 1]); idx += 2
        a = [int(data[idx + i]) for i in range(n)]; idx += n
        c = [int(data[idx + i]) for i in range(n)]; idx += n

        dp = [0] * (V + 1)
        for i in range(n):
            ai, ci = a[i], c[i]
            # Duyệt ngược từ V về ai
            for w in range(V, ai - 1, -1):
                cand = dp[w - ai] + ci
                if cand > dp[w]:
                    dp[w] = cand

        out.append(str(dp[V]))

    sys.stdout.write('\\n'.join(out))

if __name__ == '__main__':
    solve()`,
      pitfalls: [
        '<strong>Biến thể "Dãy con có tổng bằng S" (Subset Sum):</strong> Y hệt Cái túi 0/1! Chỉ cần dùng mảng boolean <code>dp[s]</code> (<code>dp[0] = true</code>), duyệt ngược <code>s</code> từ <code>S</code> về <code>a[i]</code>: <code>if (dp[s - a[i]]) dp[s] = true;</code>.',
        '<strong>Chú ý thứ tự input:</strong> Đề PTIT đôi khi nhập <code>N, V</code> rồi 1 dòng mảng <code>A[]</code> và 1 dòng mảng <code>C[]</code>; đôi khi lại nhập N dòng mỗi dòng là cặp <code>(A[i], C[i])</code>. Đọc kỹ format input!',
        'Nếu <code>C[i]</code> lớn (≤ 10⁹), đổi kiểu mảng <code>dp</code> sang <code>long long</code>.'
      ]
    },
    {
      id: 'p2-dp-lis-lcs',
      title: 'Bài 2.4 (Cặp bài DP xuất hiện nhiều nhất): LIS (O(N log N)) & LCS (O(N×M))',
      recommended: 'cpp',
      recommendText: '⚡ Khuyên dùng C++ (đặc biệt khi N, M ≤ 1000)',
      complexity: 'LIS: O(N log N) · LCS: O(N × M)',
      meaning:
        '<strong>LIS:</strong> Tìm độ dài dãy con tăng ngặt dài nhất của mảng A.<br/><strong>LCS:</strong> Tìm độ dài xâu con chung dài nhất (không cần liên tiếp) của 2 xâu S1 và S2.',
      howItWorks: [
        '<strong>LIS trong O(N log N):</strong> Duy trì mảng <code>tails</code>, trong đó <code>tails[k]</code> là phần tử kết thúc <em>nhỏ nhất</em> của một dãy con tăng độ dài <code>k+1</code>. Với mỗi <code>x</code> trong A, tìm vị trí đầu tiên <code>pos</code> sao cho <code>tails[pos] >= x</code> (dùng <code>lower_bound</code> / <code>bisect_left</code>). Nếu <code>pos == len(tails)</code> thì thêm vào cuối; ngược lại thay thế <code>tails[pos] = x</code>. Đáp án là <code>len(tails)</code>!',
        '<strong>LCS trong O(N × M):</strong> <code>dp[i][j]</code> là độ dài LCS của tiền tố <code>S1[0..i-1]</code> và <code>S2[0..j-1]</code>. Nếu <code>S1[i-1] == S2[j-1]</code> thì <code>dp[i][j] = dp[i-1][j-1] + 1</code>; ngược lại <code>dp[i][j] = max(dp[i-1][j], dp[i][j-1])</code>.'
      ],
      langNote:
        'Với LIS O(N log N), Python dùng <code>bisect_left</code> chạy rất nhanh và AC dễ dàng ngay cả khi N = 10⁵. Với LCS O(N×M) khi N = M = 1000 (10⁶ bước), C++ an toàn hơn hẳn Python.',
      cpp: `#include <bits/stdc++.h>
using namespace std;

// 1. LIS - Dãy con tăng ngặt dài nhất O(N log N)
int LIS(const vector<int>& a) {
    vector<int> tails;
    for (int x : a) {
        // Đổi lower_bound -> upper_bound nếu đề hỏi "không giảm" (<=)
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    return tails.size();
}

// 2. LCS - Xâu con chung dài nhất O(N * M)
int LCS(const string& s1, const string& s2) {
    int n = s1.size(), m = s2.size();
    vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            if (s1[i - 1] == s2[j - 1])
                dp[i][j] = dp[i - 1][j - 1] + 1;
            else
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
        }
    }
    return dp[n][m];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s1, s2;
    cin >> s1 >> s2;
    cout << LCS(s1, s2) << '\\n';
}`,
      python: `import sys
from bisect import bisect_left

# 1. LIS - Dãy con tăng ngặt dài nhất O(N log N)
def lis(a):
    tails = []
    for x in a:
        # Đổi bisect_left -> bisect_right nếu hỏi "không giảm"
        pos = bisect_left(tails, x)
        if pos == len(tails):
            tails.append(x)
        else:
            tails[pos] = x
    return len(tails)

# 2. LCS - Xâu con chung dài nhất (tối ưu 1 chiều O(M) bộ nhớ)
def lcs(s1, s2):
    m = len(s2)
    dp = [0] * (m + 1)
    for ch1 in s1:
        prev_diag = 0
        for j, ch2 in enumerate(s2, 1):
            temp = dp[j]
            if ch1 == ch2:
                dp[j] = prev_diag + 1
            elif dp[j - 1] > dp[j]:
                dp[j] = dp[j - 1]
            prev_diag = temp
    return dp[m]

if __name__ == '__main__':
    data = sys.stdin.read().split()
    if len(data) >= 2:
        print(lcs(data[0], data[1]))`,
      pitfalls: [
        '<strong>Phân biệt "tăng ngặt" (<) và "không giảm" (≤):</strong> Tăng ngặt dùng <code>lower_bound</code> / <code>bisect_left</code>; không giảm dùng <code>upper_bound</code> / <code>bisect_right</code>.',
        '<strong>Biến thể "Tổng lớn nhất của dãy con tăng dần":</strong> Không dùng <code>tails</code> được mà phải dùng DP O(N²): <code>dp[i] = a[i] + max(dp[j])</code> với mọi <code>j < i</code> và <code>a[j] < a[i]</code>.',
        '<strong>Phân biệt Xâu con chung (Subsequence - LCS) và Xâu con liên tiếp chung (Substring):</strong> Nếu liên tiếp thì khi <code>s1[i-1] != s2[j-1]</code>, đặt <code>dp[i][j] = 0</code> và lấy <code>max</code> toàn bảng.'
      ]
    }
  ]
});
