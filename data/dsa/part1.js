window.DSA_SECTIONS = window.DSA_SECTIONS || [];

window.DSA_SECTIONS.push({
  id: 'part1',
  navNum: '1',
  navTitle: 'Duyệt & Chia và trị cơ bản',
  navSub: 'Sinh, Quay lui, Lũy thừa, Dãy Fibo',
  badge: 'Phần 1 / 5 · Đề thi INT1306',
  title: 'Phần 1: Bài toán Duyệt hoặc Chia và trị cơ bản',
  description:
    'Đây thường là câu gỡ điểm (câu 1) trong đề thi 60 phút. Trọng tâm gồm 3 kỹ thuật: Thuật toán Sinh kế tiếp, Quay lui (Backtracking) liệt kê cấu hình với N nhỏ (N ≤ 20), và Chia để trị (Divide & Conquer) giải quyết N cực lớn (N ≤ 10¹⁸) trong thời gian O(log N).',
  chips: ['Sinh kế tiếp', 'Quay lui (Backtracking)', 'Lũy thừa nhị phân', 'Tìm kiếm nhị phân', 'Dãy xâu Fibo / Gấp đôi dãy'],
  theoryBlocks: [
    {
      title: '1. Thuật toán Sinh kế tiếp (Next Generation)',
      tag: 'Cơ chế 3 bước cố định',
      html: `
        <p><strong>Bản chất:</strong> Sinh tất cả các cấu hình (xâu nhị phân, tổ hợp C(n,k), hoán vị) theo đúng <em>thứ tự từ điển</em> mà <strong>không cần đệ quy</strong> — giống hệt cách cộng thêm 1 vào đồng hồ đếm số.</p>
        <p style="margin-top:6px;"><strong>Quy tắc 3 bước (áp dụng chung cho mọi bài Sinh):</strong></p>
        <ol>
          <li><strong>Tìm điểm tăng:</strong> Đi từ <em>phải sang trái</em>, tìm vị trí <code>i</code> đầu tiên <strong>chưa đạt giá trị lớn nhất</strong> có thể tại vị trí đó (VD: với tổ hợp chập <code>k</code> của <code>n</code>, giá trị cực đại tại vị trí <code>i</code> (1-indexed) là <code>n - k + i</code>).</li>
          <li><strong>Tăng phần tử tại <code>i</code>:</strong> Nếu <code>i == 0</code> ⇒ đã là cấu hình cuối cùng, dừng! Ngược lại tăng <code>a[i]++</code>.</li>
          <li><strong>Reset phần đuôi về nhỏ nhất:</strong> Gán toàn bộ các vị trí sau <code>i</code> thành giá trị nhỏ nhất hợp lệ (<code>a[j] = a[j-1] + 1</code> với tổ hợp, hoặc gán <code>0</code> với xâu nhị phân).</li>
        </ol>
      `,
      visualTitle: '🔍 Ví dụ chạy tay: Sinh tổ hợp kế tiếp của [1, 4, 5] với N = 5, K = 3',
      visualHtml: `
        <table class="trace-table">
          <thead>
            <tr><th>Bước</th><th>Cấu hình <code>a[1..3]</code></th><th>Giải thích cực đại <code>max(i) = 5 - 3 + i</code></th></tr>
          </thead>
          <tbody>
            <tr><td>Đang có</td><td><code>[1, 4, 5]</code></td><td><code>a[3]=5</code> (đạt max 5), <code>a[2]=4</code> (đạt max 4), <code>a[1]=1 &lt; 3</code> ⇒ chọn <strong>i = 1</strong>!</td></tr>
            <tr><td>Tăng <code>a[1]</code></td><td class="hl-cell"><code>[2, 4, 5]</code></td><td>Tăng <code>a[1]</code> từ <code>1 → 2</code></td></tr>
            <tr><td>Reset đuôi</td><td class="hl-green"><code>[2, 3, 4]</code></td><td>Đặt lại <code>a[2] = 2+1 = 3</code>, <code>a[3] = 3+1 = 4</code> ⇒ Tổ hợp kế tiếp!</td></tr>
          </tbody>
        </table>
      `,
      codeCaption: 'Đoạn code giải thích 3 bước Sinh tổ hợp chập K của N (và mẹo dùng thư viện có sẵn)',
      cpp: `// Sinh tổ hợp kế tiếp của mảng a[1..k] (1-indexed)
bool nextComb(vector<int>& a, int n, int k) {
    int i = k;
    // Bước 1: Tìm từ phải sang trái vị trí chưa đạt cực đại (n - k + i)
    while (i >= 1 && a[i] == n - k + i) i--;
    if (i == 0) return false;       // Đã là cấu hình cuối cùng!

    // Bước 2: Tăng phần tử tại vị trí i lên 1
    a[i]++;

    // Bước 3: Reset toàn bộ đoạn sau i về nhỏ nhất có thể
    for (int j = i + 1; j <= k; j++)
        a[j] = a[j - 1] + 1;
    return true;
}
// Mẹo phòng thi cho Hoán vị: dùng sẵn next_permutation(p.begin(), p.end())!`,
      python: `# Sinh tổ hợp kế tiếp của mảng a[0..k-1] (0-indexed)
def next_comb(a, n, k):
    i = k - 1
    # Bước 1: Giá trị lớn nhất ở vị trí i (0-indexed) là n - k + i + 1
    while i >= 0 and a[i] == n - k + i + 1:
        i -= 1
    if i < 0:
        return False          # Đã là cấu hình cuối cùng!

    # Bước 2: Tăng a[i] lên 1
    a[i] += 1

    # Bước 3: Reset toàn bộ đoạn sau i tăng dần sát nhau
    for j in range(i + 1, k):
        a[j] = a[j - 1] + 1
    return True
# Mẹo phòng thi: dùng sẵn itertools.combinations(range(1, n+1), k)!`
    },
    {
      title: '2. Quay lui (Backtracking) — Cơ chế "Thử → Đi tiếp → Hoàn trả"',
      tag: 'N ≤ 20 · Cây tìm kiếm',
      html: `
        <p><strong>Bản chất:</strong> Quay lui là thuật toán <strong>DFS trên cây các lựa chọn</strong>. Tại mỗi bước <code>i</code>, ta thử gán 1 giá trị hợp lệ, <em>ghi nhận trạng thái</em>, gọi đệ quy đi sâu xuống bước <code>i + 1</code>, và khi quay về <strong>BẮT BUỘC hoàn trả (undo)</strong> trạng thái cũ để thử nhánh khác!</p>
        <ul>
          <li><strong>Khi nào nhận diện ra Quay lui?</strong> <code>N ≤ 15..20</code>, đề yêu cầu liệt kê tất cả cấu hình thỏa điều kiện (dãy con tổng K, N quân hậu, mê cung, hoán vị có ràng buộc).</li>
          <li><strong>Bí quyết không bị TLE (Cắt tỉa):</strong> Kiểm tra điều kiện hỏng <em>ngay trước khi gọi đệ quy</em> (VD: tổng đã vượt K thì dừng ngay, không đi sâu xuống lá mới kiểm tra).</li>
        </ul>
      `,
      visualTitle: '🌳 Sơ đồ cây đệ quy Quay lui: Chọn tập con từ mảng [1, 2]',
      visualHtml: `
        <svg viewBox="0 0 640 165" width="100%" style="max-width:620px; height:auto; display:block; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <line x1="320" y1="28" x2="170" y2="82" stroke="#94a3b8" stroke-width="2"/>
          <line x1="320" y1="28" x2="470" y2="82" stroke="#94a3b8" stroke-width="2"/>
          <line x1="170" y1="82" x2="95" y2="140" stroke="#94a3b8" stroke-width="2"/>
          <line x1="170" y1="82" x2="245" y2="140" stroke="#94a3b8" stroke-width="2"/>
          <line x1="470" y1="82" x2="395" y2="140" stroke="#94a3b8" stroke-width="2"/>
          <line x1="470" y1="82" x2="545" y2="140" stroke="#94a3b8" stroke-width="2"/>

          <text x="225" y="50" font-size="11" font-weight="700" fill="#16a34a">Chọn 1 (push)</text>
          <text x="410" y="50" font-size="11" font-weight="700" fill="#ef4444">Bỏ 1 (pop)</text>
          <text x="108" y="112" font-size="11" fill="#16a34a">+2</text>
          <text x="218" y="112" font-size="11" fill="#ef4444">bỏ 2</text>
          <text x="408" y="112" font-size="11" fill="#16a34a">+2</text>
          <text x="518" y="112" font-size="11" fill="#ef4444">bỏ 2</text>

          <rect x="285" y="12" width="70" height="28" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
          <text x="320" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">[ ]</text>

          <rect x="135" y="68" width="70" height="28" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.8"/>
          <text x="170" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">[1]</text>

          <rect x="435" y="68" width="70" height="28" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.8"/>
          <text x="470" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">[ ]</text>

          <rect x="58" y="126" width="74" height="28" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
          <text x="95" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">[1, 2]</text>

          <rect x="208" y="126" width="74" height="28" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
          <text x="245" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">[1]</text>

          <rect x="358" y="126" width="74" height="28" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
          <text x="395" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">[2]</text>

          <rect x="508" y="126" width="74" height="28" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
          <text x="545" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">[ ]</text>
        </svg>
      `,
      codeCaption: 'Khung Quay lui chuẩn 4 bước (ví dụ sinh hoán vị 1..N có mảng đánh dấu used[])',
      cpp: `void Try(int i) {
    // 1. Điều kiện dừng: đã chọn đủ N vị trí
    if (i == n) { printSolution(); return; }

    // 2. Duyệt mọi ứng cử viên v có thể đặt vào vị trí i
    for (int v = 1; v <= n; v++) {
        if (!used[v]) {             // Kiểm tra hợp lệ / cắt tỉa
            used[v] = true;         // 3a. Ghi nhận trạng thái (CHỌN)
            x[i] = v;

            Try(i + 1);             // 3b. Đi sâu xuống bước tiếp theo

            used[v] = false;        // 4. HOÀN TRẢ trạng thái (QUAY LUI)!
        }
    }
}`,
      python: `def backtrack(i):
    # 1. Điều kiện dừng: đã chọn đủ N phần tử
    if i == n:
        print(*x)
        return

    # 2. Thử từng ứng cử viên v cho vị trí i
    for v in range(1, n + 1):
        if not used[v]:             # Kiểm tra hợp lệ / cắt tỉa
            used[v] = True          # 3a. Ghi nhận trạng thái (CHỌN)
            x[i] = v

            backtrack(i + 1)        # 3b. Đệ quy sang vị trí kế tiếp

            used[v] = False         # 4. HOÀN TRẢ trạng thái (QUAY LUI)!`
    },
    {
      title: '3. Chia và trị cơ bản (Divide & Conquer) — Giảm O(N) xuống O(log N)',
      tag: 'N ≤ 10¹⁸ · Chia đôi bài toán',
      html: `
        <p><strong>Bản chất:</strong> Thay vì xử lý từng phần tử một (tốn O(N)), ta chia bài toán kích thước <code>N</code> thành bài toán con kích thước <code>N/2</code> (bỏ hẳn một nửa không cần xét!). Với <code>N = 10¹⁸</code>, chỉ cần <code>log₂(10¹⁸) ≈ 60</code> bước!</p>
        <ul>
          <li><strong>3 dạng Chia & Trị hay ra nhất trong INT1306:</strong>
            <ol>
              <li><strong>Lũy thừa nhị phân:</strong> a<sup>13</sup> = a<sup>8</sup> · a<sup>4</sup> · a<sup>1</sup> (vì <code>13 = 1101₂</code>). Chỉ mất 4 bước thay vì 13 phép nhân!</li>
              <li><strong>Tìm kiếm nhị phân (Binary Search):</strong> Mảng đã sắp xếp (hoặc hàm đơn điệu). So sánh với phần tử giữa <code>mid</code> để bỏ hẳn nửa trái hoặc nửa phải.</li>
              <li><strong>Dãy đệ quy lũy thừa (Xâu Fibo / Gấp đôi dãy số):</strong> Không tạo dãy thật — chỉ tính độ dài từng nửa rồi nhảy thẳng vào nửa chứa vị trí <code>K</code>.</li>
            </ol>
          </li>
        </ul>
      `,
      visualTitle: '⚡ Chạy tay Lũy thừa nhị phân: Tính 3¹³ (nhị phân 13 = 1101₂) chỉ trong 4 vòng lặp',
      visualHtml: `
        <table class="trace-table">
          <thead>
            <tr><th>Bước</th><th><code>n</code> (nhị phân)</th><th>Bit cuối <code>n &amp; 1</code></th><th>Cập nhật <code>res</code></th><th>Bình phương cơ số <code>a</code></th></tr>
          </thead>
          <tbody>
            <tr><td>Khởi tạo</td><td><code>13 (1101)</code></td><td>—</td><td><code>res = 1</code></td><td><code>a = 3</code></td></tr>
            <tr><td>Vòng 1</td><td><code>13 (110<strong>1</strong>)</code></td><td class="hl-green">1 (Lẻ → Nhân!)</td><td class="hl-cell"><code>res = 1 × 3 = 3</code></td><td><code>a = 3² = 9</code>, <code>n = 6</code></td></tr>
            <tr><td>Vòng 2</td><td><code>6 (11<strong>0</strong>)</code></td><td>0 (Chẵn → Bỏ)</td><td><code>res = 3</code></td><td><code>a = 9² = 81</code>, <code>n = 3</code></td></tr>
            <tr><td>Vòng 3</td><td><code>3 (1<strong>1</strong>)</code></td><td class="hl-green">1 (Lẻ → Nhân!)</td><td class="hl-cell"><code>res = 3 × 81 = 243</code></td><td><code>a = 81² = 6561</code>, <code>n = 1</code></td></tr>
            <tr><td>Vòng 4</td><td><code>1 (<strong>1</strong>)</code></td><td class="hl-green">1 (Lẻ → Nhân!)</td><td class="hl-green"><code>res = 243 × 6561 = 1594323</code></td><td><code>n = 0</code> → Dừng!</td></tr>
          </tbody>
        </table>
      `,
      codeCaption: 'Khung Tìm kiếm nhị phân chuẩn (không bao giờ tràn mid, không lặp vô hạn)',
      cpp: `// Tìm vị trí đầu tiên có a[mid] >= target trong mảng tăng dần
int binarySearch(const vector<int>& a, int target) {
    int l = 0, r = (int)a.size() - 1, ans = -1;
    while (l <= r) {
        int mid = l + (r - l) / 2;   // Tránh tràn số (l + r)
        if (a[mid] == target) {
            ans = mid;               // Ghi nhận kết quả
            r = mid - 1;             // Tiếp tục tìm bên trái để lấy vị trí ĐẦU TIÊN
        } else if (a[mid] < target) {
            l = mid + 1;             // Bỏ hẳn nửa trái
        } else {
            r = mid - 1;             // Bỏ hẳn nửa phải
        }
    }
    return ans;
}`,
      python: `# Tìm vị trí đầu tiên có a[mid] >= target trong mảng tăng dần
def binary_search(a, target):
    l, r, ans = 0, len(a) - 1, -1
    while l <= r:
        mid = (l + r) // 2           # Chia đôi đoạn tìm kiếm
        if a[mid] == target:
            ans = mid                # Lưu lại kết quả
            r = mid - 1              # Tiếp tục ép sang trái để tìm vị trí ĐẦU TIÊN
        elif a[mid] < target:
            l = mid + 1              # Loại bỏ hoàn toàn nửa trái
        else:
            r = mid - 1              # Loại bỏ hoàn toàn nửa phải
    return ans`
    }
  ],
  problems: [
    {
      id: 'p1-backtrack-sum',
      title: 'Bài 1.1 (Quay lui kinh điển): Liệt kê dãy con có tổng bằng K',
      recommended: 'cpp',
      recommendText: 'Khuyên dùng: C++ (nhanh khi nhiều nhánh)',
      complexity: 'O(2^N) · N ≤ 20',
      meaning:
        'Cho mảng A gồm N số nguyên dương phân biệt và số K. Liệt kê tất cả các dãy con (theo thứ tự từ điển) có tổng đúng bằng K. Đây là khuôn mẫu Quay lui chuẩn nhất: nắm chắc bài này bạn sẽ làm được mọi bài tổ hợp, đổi tiền quay lui, tập con.',
      howItWorks: [
        '<strong>Bước 1:</strong> Sắp xếp mảng <code>A</code> tăng dần để các nghiệm sinh ra tự động đúng thứ tự từ điển, đồng thời giúp cắt tỉa hiệu quả.',
        '<strong>Bước 2:</strong> Hàm đệ quy <code>Try(start, curSum)</code> thử chọn từng phần tử <code>A[j]</code> với <code>j</code> từ <code>start</code> đến <code>N-1</code>.',
        '<strong>Bước 3 (Cắt tỉa):</strong> Vì mảng đã tăng dần, nếu <code>curSum + A[j] > K</code> thì <code>break</code> luôn (không cần xét các phần tử sau vì chúng còn lớn hơn nữa).',
        '<strong>Bước 4:</strong> Thêm <code>A[j]</code> vào danh sách tạm <code>path</code>, gọi đệ quy <code>Try(j + 1, curSum + A[j])</code>, sau đó <code>pop_back()</code> để quay lui thử nhánh khác.'
      ],
      langNote:
        'Với N ≤ 20, cả C++ và Python đều AC tốt nếu cắt tỉa chuẩn. Tuy nhiên nếu đề tăng N lên 25–30 hoặc có nhiều bộ test, C++ an toàn hơn hẳn vì đệ quy không bị overhead hàm như Python.',
      cpp: `#include <bits/stdc++.h>
using namespace std;

int n, K;
vector<int> a, path;
bool found;

void Try(int start, int curSum) {
    if (curSum == K) {
        found = true;
        cout << "[";
        for (int i = 0; i < (int)path.size(); i++) {
            cout << path[i] << (i + 1 < (int)path.size() ? " " : "");
        }
        cout << "] ";
        return;
    }
    for (int j = start; j < n; j++) {
        if (curSum + a[j] > K) break; // Cắt tỉa nhờ mảng đã sort
        path.push_back(a[j]);
        Try(j + 1, curSum + a[j]);    // Nếu được dùng lại phần tử: truyền j thay vì j+1
        path.pop_back();              // Quay lui (hoàn trả trạng thái)
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int T; cin >> T;
    while (T--) {
        cin >> n >> K;
        a.resize(n);
        for (int &x : a) cin >> x;
        sort(a.begin(), a.end());
        path.clear();
        found = false;
        Try(0, 0);
        if (!found) cout << -1;
        cout << '\\n';
    }
}`,
      python: `import sys
sys.setrecursionlimit(10**6)

def solve():
    data = sys.stdin.read().split()
    if not data: return
    idx = 0
    T = int(data[idx]); idx += 1
    out = []

    for _ in range(T):
        n = int(data[idx]); K = int(data[idx + 1]); idx += 2
        a = sorted(int(data[idx + i]) for i in range(n))
        idx += n

        res = []
        path = []

        def backtrack(start, cur_sum):
            if cur_sum == K:
                res.append('[' + ' '.join(map(str, path)) + ']')
                return
            for j in range(start, n):
                if cur_sum + a[j] > K:
                    break  # Cắt tỉa ngay vì mảng đã tăng dần
                path.append(a[j])
                backtrack(j + 1, cur_sum + a[j])
                path.pop() # Quay lui

        backtrack(0, 0)
        out.append(' '.join(res) if res else '-1')

    sys.stdout.write('\\n'.join(out))

if __name__ == '__main__':
    solve()`,
      pitfalls: [
        '<strong>Biến thể hay gặp:</strong> Nếu đề cho mảng có <em>phần tử trùng nhau</em> và yêu cầu không in tổ hợp trùng, thêm dòng <code>if (j > start && a[j] == a[j - 1]) continue;</code> trong vòng <code>for</code>.',
        '<strong>Biến thể dùng lặp phần tử:</strong> Nếu mỗi phần tử được chọn nhiều lần (như đổi tiền), chỉ cần đổi <code>Try(j + 1, ...)</code> thành <code>Try(j, ...)</code>.',
        'Đừng quên in <code>-1</code> khi không có nghiệm nào!'
      ]
    },
    {
      id: 'p1-binpow-matrix',
      title: 'Bài 1.2 (Chia để trị): Lũy thừa nhị phân & Số Fibonacci thứ N (N ≤ 10¹⁸)',
      recommended: 'both',
      recommendText: 'Cả 2 đều AC (Python có pow(a, b, mod))',
      complexity: 'O(log N)',
      meaning:
        'Tính aⁿ mod (10⁹+7) và tính số Fibonacci thứ N modulo 10⁹+7 với N lên tới 10¹⁸. Dùng vòng lặp thường O(N) chắc chắn TLE, bắt buộc phải dùng Chia để trị O(log N) bằng Lũy thừa nhị phân / Lũy thừa ma trận 2×2.',
      howItWorks: [
        '<strong>Lũy thừa số:</strong> Biểu diễn số mũ <code>n</code> ở dạng nhị phân. Khi bit cuối của <code>n</code> là 1 (<code>n & 1</code>), nhân <code>res</code> với <code>a</code>. Sau đó bình phương <code>a = a * a % MOD</code> và chia đôi <code>n >>= 1</code>.',
        '<strong>Lũy thừa ma trận cho Fibonacci:</strong> Ta có công thức ma trận <code>[[1,1],[1,0]]^n = [[F(n+1), F(n)], [F(n), F(n-1)]]</code>. Dùng đúng thuật toán lũy thừa nhị phân nhưng thay phép nhân số bằng phép nhân ma trận 2×2!',
        'Chỉ mất tối đa ~60 bước nhân ma trận cho N = 10¹⁸ (chạy chưa tới 1 mili-giây).'
      ],
      langNote:
        'Với lũy thừa số thường <code>a^n % MOD</code>, Python có hàm built-in viết bằng C là <code>pow(a, n, MOD)</code> — nhanh ngang C++ và không bao giờ tràn số khi nhân <code>a * a</code> (kể cả khi <code>MOD > 10^9</code>, điều mà C++ sẽ bị tràn <code>long long</code> nếu không dùng <code>__int128</code>)!',
      cpp: `#include <bits/stdc++.h>
using namespace std;
using ll = long long;
const ll MOD = 1e9 + 7;

// 1. Lũy thừa nhị phân cơ bản: tính (a^n) % MOD
ll binPow(ll a, ll n) {
    ll res = 1;
    a %= MOD;
    while (n > 0) {
        if (n & 1) res = (res * a) % MOD;
        a = (a * a) % MOD;
        n >>= 1;
    }
    return res;
}

// 2. Lũy thừa ma trận 2x2 tính Fibonacci thứ N (N <= 10^18)
struct Matrix {
    ll m[2][2];
};

Matrix mul(const Matrix &A, const Matrix &B) {
    Matrix C{};
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 2; j++)
            for (int k = 0; k < 2; k++)
                C.m[i][j] = (C.m[i][j] + A.m[i][k] * B.m[k][j]) % MOD;
    return C;
}

ll fib(ll n) {
    if (n == 0) return 0;
    Matrix res = {{{1, 0}, {0, 1}}}; // Ma trận đơn vị
    Matrix base = {{{1, 1}, {1, 0}}};
    while (n > 0) {
        if (n & 1) res = mul(res, base);
        base = mul(base, base);
        n >>= 1;
    }
    return res.m[0][1]; // F(n)
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int T; cin >> T;
    while (T--) {
        ll n; cin >> n;
        cout << fib(n) << '\\n';
    }
}`,
      python: `import sys
MOD = 10**9 + 7

# 1. Lũy thừa nhị phân: Python có sẵn pow(a, n, MOD) siêu nhanh!
# def bin_pow(a, n): return pow(a, n, MOD)

# 2. Lũy thừa ma trận 2x2 tính Fibonacci thứ N (N <= 10^18)
def mat_mul(A, B):
    return [
        [(A[0][0]*B[0][0] + A[0][1]*B[1][0]) % MOD,
         (A[0][0]*B[0][1] + A[0][1]*B[1][1]) % MOD],
        [(A[1][0]*B[0][0] + A[1][1]*B[1][0]) % MOD,
         (A[1][0]*B[0][1] + A[1][1]*B[1][1]) % MOD],
    ]

def fib(n):
    if n == 0:
        return 0
    res = [[1, 0], [0, 1]]  # Ma trận đơn vị
    base = [[1, 1], [1, 0]]
    while n > 0:
        if n & 1:
            res = mat_mul(res, base)
        base = mat_mul(base, base)
        n >>= 1
    return res[0][1]

def solve():
    data = sys.stdin.read().split()
    if not data: return
    T = int(data[0])
    out = [str(fib(int(data[i]))) for i in range(1, T + 1)]
    sys.stdout.write('\\n'.join(out))

if __name__ == '__main__':
    solve()`,
      pitfalls: [
        'Trong C++, phải khai báo <code>ll</code> (<code>long long</code>) cho cả <code>n</code>, <code>a</code>, <code>res</code> và phần tử ma trận. Chỉ cần quên 1 chỗ dùng <code>int</code> là phép nhân <code>10⁹ * 10⁹</code> sẽ tràn số ra số âm!',
        'Kiểm tra kỹ định nghĩa đề bài: <code>F(0) = 0, F(1) = 1</code> hay <code>F(1) = 1, F(2) = 1</code>. Công thức trên thỏa cả hai (F(0)=0, F(1)=1, F(2)=1, F(3)=2).',
        'Đề hay biến tấu thành <em>Lũy thừa ma trận K×K</em> (K ≤ 10): chỉ cần đổi kích thước mảng từ 2 thành K, logic y hệt.'
      ]
    },
    {
      id: 'p1-fibo-word',
      title: 'Bài 1.3 (Chia để trị "tủ" PTIT): Dãy xâu Fibonacci (Tìm ký tự thứ K của G(N))',
      recommended: 'both',
      recommendText: 'Cả 2 đều O(N) siêu nhanh (N ≤ 92)',
      complexity: 'O(N) thời gian · O(N) bộ nhớ',
      meaning:
        'Định nghĩa G(1) = "A", G(2) = "B", G(N) = G(N-2) + G(N-1). Cho N ≤ 92 và K ≤ 10¹⁸, tìm ký tự thứ K (1-indexed) của xâu G(N). Đây là bài Chia và trị kinh điển xuất hiện cực nhiều trong đề thi INT1306 (cùng họ với bài "Gấp đôi dãy số").',
      howItWorks: [
        '<strong>Nhận xét cốt lõi:</strong> Độ dài của <code>G(N)</code> chính là số Fibonacci <code>F[N]</code> (với F[1]=1, F[2]=1, F[N]=F[N-2]+F[N-1]). Với N=92, F[92] ≈ 7.5×10¹⁸ nên không thể tạo xâu thật.',
        '<strong>Quy tắc chia đôi:</strong> Vì <code>G(N) = G(N-2) + G(N-1)</code>:',
        '• Nếu <code>K ≤ F[N-2]</code>: ký tự thứ K nằm trong nửa đầu <code>G(N-2)</code> ⇒ giảm bài toán về <code>(N - 2, K)</code>.',
        '• Ngược lại (<code>K > F[N-2]</code>): ký tự thứ K nằm trong nửa sau <code>G(N-1)</code> ở vị trí mới <code>K - F[N-2]</code> ⇒ giảm về <code>(N - 1, K - F[N-2])</code>.',
        'Lặp đến khi <code>N == 1</code> (trả về \'A\') hoặc <code>N == 2</code> (trả về \'B\').'
      ],
      langNote:
        'Cả hai ngôn ngữ đều chạy trong tích tắc (~90 bước lặp). Python có lợi thế nhỏ là nếu đề cho N > 92 (vượt 64-bit), Python vẫn tính F[N] chính xác không bị tràn số!',
      cpp: `#include <bits/stdc++.h>
using namespace std;
using ll = long long;

ll F[95];

char findChar(int n, ll k) {
    while (n > 2) {
        if (k <= F[n - 2]) {
            n -= 2;
        } else {
            k -= F[n - 2];
            n -= 1;
        }
    }
    return (n == 1) ? 'A' : 'B';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    F[1] = 1; F[2] = 1;
    for (int i = 3; i <= 92; i++) F[i] = F[i - 2] + F[i - 1];

    int T; cin >> T;
    while (T--) {
        int n; ll k;
        cin >> n >> k;
        cout << findChar(n, k) << '\\n';
    }
}`,
      python: `import sys

def solve():
    data = sys.stdin.read().split()
    if not data: return
    # Tính sẵn dãy độ dài Fibonacci (Python không giới hạn 92!)
    F = [0] * 100
    F[1] = F[2] = 1
    for i in range(3, 100):
        F[i] = F[i - 2] + F[i - 1]

    T = int(data[0])
    idx = 1
    out = []
    for _ in range(T):
        n = int(data[idx]); k = int(data[idx + 1]); idx += 2
        while n > 2:
            if k <= F[n - 2]:
                n -= 2
            else:
                k -= F[n - 2]
                n -= 1
        out.append('A' if n == 1 else 'B')

    sys.stdout.write('\\n'.join(out))

if __name__ == '__main__':
    solve()`,
      pitfalls: [
        '<strong>Chú ý thứ tự ghép xâu:</strong> Đề có thể ghi <code>G(N) = G(N-2) + G(N-1)</code> (so sánh K với <code>F[n-2]</code>) HOẶC <code>G(N) = G(N-1) + G(N-2)</code> (so sánh K với <code>F[n-1]</code>). Đọc thật kỹ đề!',
        '<strong>Bài anh em — Gấp đôi dãy số:</strong> Bước 1 là <code>[1]</code>, bước N là <code>S(N-1) + [N] + S(N-1)</code>. Phần tử giữa ở vị trí <code>mid = 2^(N-1)</code> có giá trị là <code>N</code>. Nếu <code>K == mid</code> trả về <code>N</code>; nếu <code>K < mid</code> tìm ở <code>(N-1, K)</code>; nếu <code>K > mid</code> tìm ở <code>(N-1, K - mid)</code>!'
      ]
    }
  ]
});
