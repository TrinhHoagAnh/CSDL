window.DSA_SECTIONS = window.DSA_SECTIONS || [];

window.DSA_SECTIONS.push({
  id: 'overview',
  navNum: '★',
  navTitle: 'Chiến thuật 9+ & C++ vs Python',
  navSub: '60 phút · 5 câu · Template chuẩn',
  badge: 'Mục tiêu 9–10 điểm · INT1306',
  title: 'Chiến thuật thi 60 phút & Cách chọn C++ hay Python để AC',
  description:
    'Đề thi INT1306 gồm 5 câu trong 60 phút (trung bình chỉ 12 phút/câu). Muốn đạt 9+ điểm (AC 4.5–5/5 câu), bạn không chỉ cần thuộc thuật toán mà còn phải nhận diện dạng bài trong 60 giây đầu và chọn đúng ngôn ngữ (C++ hoặc Python) để tránh TLE, tràn số (Overflow) hoặc bug nhập xuất.',
  chips: ['Thời gian: 60 phút', 'Số câu: 5 phần', 'Mục tiêu: ≥ 4.5/5 câu AC', 'Ngôn ngữ: C++ & Python'],
  theoryBlocks: [
    {
      title: '⏱️ Phân bổ thời gian vàng (60 phút)',
      html: `
        <ol>
          <li><strong>Phút 0 – 3:</strong> Đọc lướt cả 5 đề. Khoanh ngay 2–3 câu dễ nhất (thường là <em>Phần 1: Duyệt/Chia trị</em>, <em>Phần 3: Stack/Queue</em>, hoặc <em>Phần 4: DFS/BFS cơ bản</em>).</li>
          <li><strong>Phút 3 – 25:</strong> Code chắc tay và nộp AC 2–3 câu dễ trước để giữ tâm lý vững (đã cầm chắc 5–6 điểm).</li>
          <li><strong>Phút 25 – 48:</strong> Xử lý 2 câu nặng hơn (<em>Phần 2: Quy hoạch động/Nhánh cận</em> và <em>Phần 5: Cây nhị phân/BST/AVL</em>).</li>
          <li><strong>Phút 48 – 60:</strong> Debug test biên (N = 0, N = 1, số âm, tràn <code>long long</code>, đồ thị không liên thông) hoặc tối ưu câu đang bị TLE.</li>
        </ol>
      `
    },
    {
      title: '🎯 Bí quyết tránh mất điểm oan (WA / TLE / RE)',
      html: `
        <ul>
          <li><strong>Đa test case (T bộ test):</strong> Hầu hết đề PTIT có <code>T</code> ở dòng đầu. <strong>LUÔN reset</strong> mảng <code>visited</code>, danh sách kề <code>adj</code>, <code>stack</code>, biến toàn cục <code>ans</code> ở đầu mỗi test!</li>
          <li><strong>Tràn số (Overflow):</strong> C++ dùng <code>long long</code> (tối đa ~9×10<sup>18</sup>). Nếu kết quả > 10<sup>18</sup> hoặc cần chia lấy dư trên số cực lớn -> <strong>chuyển ngay sang Python</strong>.</li>
          <li><strong>Đệ quy sâu trong Python:</strong> Mặc định Python giới hạn 1000 tầng đệ quy (dễ dính <code>RecursionError</code> khi DFS/Cây lệch). Luôn ghi <code>sys.setrecursionlimit(10**6)</code> ở đầu file.</li>
        </ul>
      `
    }
  ],
  customHtml: `
    <h3 class="block-heading">⚔️ Ma trận quyết định: Khi nào dùng C++ vs Khi nào dùng Python?</h3>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Tình huống trong đề thi</th>
            <th>Nên chọn</th>
            <th>Lý do thực chiến (Tại sao AC / không AC?)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Số nguyên cực lớn (BigInt)</strong>: Số BDN, số lộc phát, tổ hợp không mod, Fibo lớn, nhân số lớn</td>
            <td><span class="badge python">🐍 Python</span></td>
            <td>Python hỗ trợ số nguyên độ dài vô hạn tự động. C++ dùng <code>long long</code> rất dễ tràn số (WA âm thầm) hoặc phải tự code <code>string</code> BigInt tốn 15 phút.</td>
          </tr>
          <tr>
            <td><strong>Xử lý chuỗi, biểu thức, tách từ</strong>: Trung tố -> Hậu tố, biểu thức dấu ngoặc, đọc dòng dữ liệu rối</td>
            <td><span class="badge python">🐍 Python</span></td>
            <td><code>split()</code>, slicing <code>s[::-1]</code>, <code>eval</code> (nếu bài chỉ hỏi giá trị biểu thức đơn giản) giúp code ngắn bằng 1/3 C++ và không lo lỗi <code>cin.ignore()</code> dính ký tự xuống dòng <code>\\n</code>.</td>
          </tr>
          <tr>
            <td><strong>Quay lui / Nhánh cận (TSP, N-Queens, Tổng = K)</strong></td>
            <td><span class="badge cpp">⚡ C++</span></td>
            <td>C++ chạy nhanh hơn Python 20–50 lần trên vòng lặp đệ quy. Cùng một thuật toán nhánh cận, C++ chạy 0.05s (AC) còn Python rất dễ TLE (> 1s).</td>
          </tr>
          <tr>
            <td><strong>Quy hoạch động O(N²) với N ≥ 2000 hoặc Đồ thị V, E ≥ 10⁵</strong></td>
            <td><span class="badge cpp">⚡ C++</span></td>
            <td>Vòng lặp lồng nhau 10⁷–10⁸ bước trong C++ mất ~0.1–0.3s, còn Python thường vượt giới hạn 1–2s của chấm bài tự động.</td>
          </tr>
          <tr>
            <td><strong>Cây nhị phân, BST, AVL</strong></td>
            <td><span class="badge both">⚖️ Cả 2 (Ưu tiên C++ nếu N lớn)</span></td>
            <td>Python viết class <code>Node</code> gọn, không sợ rò rỉ bộ nhớ / con trỏ <code>nullptr</code>. Tuy nhiên nếu cây lệch sâu hoặc nhiều truy vấn, C++ nhanh và an toàn stack hơn.</td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  problems: [
    {
      id: 'ov-template',
      title: 'Template khởi đầu siêu tốc (Fast I/O & Boilerplate phòng thi)',
      recommended: 'both',
      recommendText: 'Thuộc lòng cả 2 khung code',
      complexity: 'Chuẩn bị trong 30 giây đầu',
      meaning:
        'Khung code nhập xuất chuẩn giúp tránh TLE do I/O chậm (nhất là khi input có 10⁵ số) và tránh lỗi dính bộ đệm khi đọc chuỗi + số lẫn lộn.',
      howItWorks: [
        '<strong>C++:</strong> <code>ios::sync_with_stdio(false); cin.tie(nullptr);</code> tắt đồng bộ với <code>stdio</code> giúp <code>cin/cout</code> nhanh ngang <code>scanf/printf</code>. Dùng <code>\'\\n\'</code> thay cho <code>endl</code> vì <code>endl</code> ép flush bộ đệm gây chậm.',
        '<strong>Python:</strong> <code>sys.stdin.read().split()</code> đọc toàn bộ input một lần thành danh sách token (nhanh gấp 5–10 lần gọi <code>input()</code> trong vòng lặp), tự động bỏ qua mọi khoảng trắng/dòng trống thừa!'
      ],
      langNote:
        'Mẹo sống còn với Python: Đề thi PTIT đôi khi có khoảng trắng thừa cuối dòng hoặc nhiều số trên cùng 1 dòng/tách dòng bất ngờ. Dùng <code>data = sys.stdin.read().split()</code> và con trỏ <code>idx</code> giúp bạn KHÔNG BAO GIỜ bị <code>ValueError</code> hay <code>EOFError</code>!',
      cpp: `#include <bits/stdc++.h>
using namespace std;

using ll = long long;
const ll MOD = 1e9 + 7;
const ll INF = 1e18;

void solve() {
    // Đọc input và xử lý 1 bộ test tại đây
    int n;
    cin >> n;
    vector<ll> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    // ... thuật toán ...
    cout << n << '\\n';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int T = 1;
    cin >> T; // Bỏ dòng này nếu đề chỉ có 1 bộ test
    while (T--) {
        solve();
    }
    return 0;
}`,
      python: `import sys
from collections import deque, defaultdict
import heapq

# Bắt buộc cho DFS, Cây, Quay lui sâu
sys.setrecursionlimit(10**6)

def solve():
    # Đọc toàn bộ token 1 lần -> siêu nhanh, miễn nhiễm dòng trống
    data = sys.stdin.read().split()
    if not data:
        return
    idx = 0
    T = int(data[idx]); idx += 1

    out = []
    for _ in range(T):
        n = int(data[idx]); idx += 1
        a = [int(data[idx + i]) for i in range(n)]
        idx += n

        # ... thuật toán ...
        out.append(str(n))

    sys.stdout.write('\\n'.join(out))

if __name__ == '__main__':
    solve()`,
      pitfalls: [
        'Trong C++, khi đã bật <code>ios::sync_with_stdio(false)</code>, KHÔNG trộn lẫn <code>cin/cout</code> với <code>scanf/printf</code>.',
        'Trong C++, nếu đọc số <code>cin >> n</code> rồi đọc cả dòng chuỗi bằng <code>getline(cin, s)</code>, nhớ dùng <code>cin >> ws;</code> (hoặc <code>cin.ignore()</code>) trước <code>getline</code> để nuốt ký tự <code>\\n</code> còn sót.',
        'Trong Python, nếu đề yêu cầu đọc từng dòng giữ nguyên khoảng trắng (như biểu thức trung tố), dùng <code>sys.stdin.read().splitlines()</code> thay vì <code>split()</code>.'
      ]
    }
  ]
});
