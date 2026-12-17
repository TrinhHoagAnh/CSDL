window.DSA_SECTIONS = window.DSA_SECTIONS || [];

window.DSA_SECTIONS.push({
  id: 'part3',
  navNum: '3',
  navTitle: 'Ngăn xếp & Hàng đợi',
  navSub: 'Stack, Biểu thức, Monotonic, Queue BFS',
  badge: 'Phần 3 / 5 · Đề thi INT1306',
  title: 'Phần 3: Cấu trúc dữ liệu cơ bản (Ngăn xếp / Hàng đợi)',
  description:
    'Phần 3 là mỏ điểm rất dễ ăn trọn nếu thuộc 4 mẫu kinh điển: (1) Kiểm tra ngoặc & Biểu thức trung tố/hậu tố/tiền tố, (2) Ngăn xếp đơn điệu (Next Greater Element / Hình chữ nhật lớn nhất), (3) Hàng đợi sinh số (Số nhị phân / Số BDN / Số lộc phát — Python cực mạnh!), và (4) BFS trạng thái ngắn nhất.',
  chips: ['Stack (LIFO)', 'Biểu thức Hậu tố / Trung tố', 'Monotonic Stack', 'Queue sinh số (BDN / Lộc phát)', 'BFS trạng thái (Biến đổi S-T)'],
  theoryBlocks: [
    {
      title: '1. Ngăn xếp (Stack — LIFO) & Ứng dụng kiểm tra ngoặc / biểu thức',
      tag: 'Vào sau ra trước · O(1)',
      html: `
        <p><strong>Bản chất:</strong> Hãy tưởng tượng một <em>chồng đĩa</em> — bạn chỉ có thể đặt đĩa mới lên <strong>đỉnh</strong> (<code>push</code>) và lấy đĩa ra từ chính <strong>đỉnh</strong> đó (<code>pop</code>). Mọi thao tác đều tốn đúng <strong>O(1)</strong>.</p>
        <ul>
          <li><strong>Khi nào nghĩ ngay tới Stack?</strong> Khi gặp bài toán có tính chất <em>"cặp đôi lồng nhau"</em> (dấu ngoặc <code>()[]{}</code>, thẻ HTML), <em>"đảo ngược thứ tự"</em>, hoặc <em>"tính biểu thức toán học"</em>.</li>
          <li><strong>Cơ chế kiểm tra ngoặc đúng:</strong> Gặp ngoặc mở → đẩy vào Stack. Gặp ngoặc đóng → kiểm tra đỉnh Stack có phải ngoặc mở tương ứng không (nếu Stack rỗng hoặc lệch loại ⇒ <strong>SAI ngay</strong>). Hết xâu, Stack phải rỗng hoàn toàn!</li>
        </ul>
      `,
      visualTitle: '📦 Sơ đồ trực quan: Stack (LIFO - Vào sau ra trước) vs Queue (FIFO - Vào trước ra trước)',
      visualHtml: `
        <svg viewBox="0 0 720 148" width="100%" style="max-width:700px; height:auto; display:block; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <!-- STACK -->
          <text x="165" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">STACK (LIFO - 1 đầu mở)</text>
          <path d="M 70 36 L 70 130 L 260 130 L 260 36" fill="none" stroke="#64748b" stroke-width="2.5"/>
          <rect x="82" y="99" width="166" height="25" rx="6" fill="#e2e8f0" stroke="#94a3b8"/>
          <text x="165" y="116" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">10 (vào trước)</text>
          <rect x="82" y="69" width="166" height="25" rx="6" fill="#dbeafe" stroke="#2563eb"/>
          <text x="165" y="86" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">20</text>
          <rect x="82" y="39" width="166" height="25" rx="6" fill="#dcfce7" stroke="#16a34a"/>
          <text x="165" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">30 (TOP - ra trước)</text>

          <!-- Divider -->
          <line x1="320" y1="15" x2="320" y2="136" stroke="#cbd5e1" stroke-dasharray="4,4" stroke-width="1.5"/>

          <!-- QUEUE -->
          <text x="520" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">QUEUE (FIFO - 2 đầu mở)</text>
          <line x1="365" y1="54" x2="675" y2="54" stroke="#64748b" stroke-width="2.5"/>
          <line x1="365" y1="106" x2="675" y2="106" stroke="#64748b" stroke-width="2.5"/>
          <rect x="377" y="63" width="90" height="34" rx="6" fill="#dcfce7" stroke="#16a34a"/>
          <text x="422" y="84" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">10 (FRONT)</text>
          <rect x="477" y="63" width="86" height="34" rx="6" fill="#dbeafe" stroke="#2563eb"/>
          <text x="520" y="84" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">20</text>
          <rect x="573" y="63" width="90" height="34" rx="6" fill="#e2e8f0" stroke="#94a3b8"/>
          <text x="618" y="84" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">30 (BACK)</text>
          <text x="422" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#16a34a">← pop() ra đầu này</text>
          <text x="618" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">← push() vào đầu này</text>
        </svg>
      `,
      codeCaption: 'Đoạn code minh họa Kiểm tra dãy ngoặc đúng (), [], {} bằng Stack (mẫu ruột thi cử)',
      cpp: `bool isValidBrackets(const string& s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') {
            st.push(c);                        // Ngoặc mở -> đẩy vào stack
        } else {
            if (st.empty()) return false;      // Ngoặc đóng mà không có mở -> SAI
            char t = st.top(); st.pop();
            if ((c == ')' && t != '(') ||
                (c == ']' && t != '[') ||
                (c == '}' && t != '{')) return false;
        }
    }
    return st.empty(); // Đúng khi và chỉ khi không còn ngoặc mở nào thừa!
}`,
      python: `def is_valid_brackets(s):
    st = []
    match = {')': '(', ']': '[', '}': '{'}     # Bảng ghép cặp cực gọn
    for c in s:
        if c in '([{':
            st.append(c)                       # Ngoặc mở -> đẩy vào stack
        else:
            if not st or st[-1] != match[c]:   # Rỗng hoặc sai loại -> SAI
                return False
            st.pop()
    return len(st) == 0                        # Đúng khi stack rỗng hoàn toàn`
    },
    {
      title: '2. Ngăn xếp đơn điệu (Monotonic Stack) — Giải thích vì sao chỉ tốn O(N)',
      tag: 'Kỹ thuật ăn điểm 9+',
      html: `
        <p><strong>Bản chất:</strong> Là một Stack mà các phần tử bên trong luôn được duy trì theo thứ tự <strong>tăng dần</strong> hoặc <strong>giảm dần</strong>. Trước khi đẩy phần tử mới <code>x</code> vào, ta <code>pop()</code> vứt bỏ tất cả những phần tử trên đỉnh bị <code>x</code> "che khuất" (không bao giờ còn giá trị sử dụng nữa).</p>
        <p style="margin-top:6px;"><strong>Tại sao có vòng <code>while</code> trong vòng <code>for</code> mà vẫn là O(N)?</strong> Vì mỗi phần tử trong mảng chỉ được <code>push</code> vào Stack đúng <strong>1 lần</strong> và bị <code>pop</code> ra <strong>tối đa 1 lần</strong> ⇒ tổng số lần chạy của <code>while</code> trên toàn bộ chương trình không bao giờ vượt quá <code>N</code>!</p>
      `,
      visualTitle: '🔍 Bảng chạy tay: Tìm phần tử lớn hơn đầu tiên bên phải cho mảng [4, 5, 2, 10] (duyệt từ PHẢI → TRÁI)',
      visualHtml: `
        <table class="trace-table">
          <thead>
            <tr><th>Xét <code>A[i]</code></th><th>Pop các phần tử <code>≤ A[i]</code></th><th>Đáp án <code>res[i] = st.top()</code></th><th>Stack sau khi push <code>A[i]</code></th></tr>
          </thead>
          <tbody>
            <tr><td><code>i=3, A[3]=10</code></td><td>Stack rỗng</td><td class="hl-warn"><code>-1</code></td><td><code>[10]</code></td></tr>
            <tr><td><code>i=2, A[2]=2</code></td><td><code>10 &gt; 2</code> (không pop)</td><td class="hl-green"><code>10</code></td><td><code>[10, 2]</code></td></tr>
            <tr><td><code>i=1, A[1]=5</code></td><td>Pop <code>2</code> (vì <code>2 ≤ 5</code> bị che khuất!)</td><td class="hl-green"><code>10</code></td><td><code>[10, 5]</code></td></tr>
            <tr><td><code>i=0, A[0]=4</code></td><td><code>5 &gt; 4</code> (không pop)</td><td class="hl-green"><code>5</code></td><td><code>[10, 5, 4]</code></td></tr>
          </tbody>
        </table>
      `,
      codeCaption: 'Khung Monotonic Stack 6 dòng (chỉ cần đổi dấu <= thành >= là tìm phần tử NHỎ hơn đầu tiên!)',
      cpp: `stack<int> st;
for (int i = n - 1; i >= 0; i--) {
    // Vứt bỏ mọi phần tử bên phải <= a[i] vì bị a[i] che khuất
    while (!st.empty() && st.top() <= a[i]) st.pop();
    res[i] = st.empty() ? -1 : st.top(); // Đỉnh stack chính là phần tử lớn hơn gần nhất!
    st.push(a[i]);
}`,
      python: `st = []
for i in range(n - 1, -1, -1):
    # Vứt bỏ mọi phần tử bên phải <= a[i] vì không còn hữu ích nữa
    while st and st[-1] <= a[i]:
        st.pop()
    res[i] = st[-1] if st else -1        # Đỉnh stack chính là đáp án!
    st.append(a[i])`
    },
    {
      title: '3. Hàng đợi (Queue / Deque — FIFO) — Cơ chế loang theo từng lớp (BFS)',
      tag: 'Sinh số & Đường đi ngắn nhất',
      html: `
        <p><strong>Bản chất:</strong> Vào trước ra trước (như xếp hàng mua vé). Nhờ tính chất này, mọi trạng thái ở bước <code>k</code> luôn được xử lý <strong>trước</strong> mọi trạng thái ở bước <code>k + 1</code>:</p>
        <ul>
          <li><strong>Ứng dụng 1 — Sinh số tăng dần:</strong> Khi sinh số nhị phân (<code>1 → 10, 11 → 100, 101...</code>) hay số lộc phát (<code>6, 8 → 66, 68, 86, 88...</code>), thứ tự lấy ra khỏi Queue tự động <strong>tăng dần tuyệt đối</strong>!</li>
          <li><strong>Ứng dụng 2 — Tìm số bước ít nhất (BFS):</strong> Lần đầu tiên chạm tới đích <code>T</code> chắc chắn là đường đi ngắn nhất.</li>
          <li><strong>⚠️ Cạm bẫy Python:</strong> Tuyệt đối KHÔNG dùng <code>list.pop(0)</code> để làm Queue vì Python phải dịch cả mảng sang trái tốn <strong>O(N)</strong> mỗi lần pop (dễ TLE)! Luôn dùng <code>collections.deque</code> với <code>popleft()</code> tốn <strong>O(1)</strong>.</li>
        </ul>
      `,
      codeCaption: 'Ví dụ minh họa ngắn: Dùng Queue in tất cả các số nhị phân từ 1 đến N',
      cpp: `void printBinary1ToN(int n) {
    queue<string> q;
    q.push("1");                         // Bắt đầu từ "1"
    for (int i = 0; i < n; i++) {
        string s = q.front(); q.pop();   // Lấy số nhỏ nhất hiện tại
        cout << s << ' ';
        q.push(s + "0");                 // Sinh 2 số kế tiếp đẩy vào cuối hàng đợi
        q.push(s + "1");
    }
}`,
      python: `from collections import deque

def print_binary_1_to_n(n):
    q = deque(["1"])                     # Dùng deque (popleft tốn O(1)!)
    res = []
    for _ in range(n):
        s = q.popleft()                  # Lấy số nhị phân nhỏ nhất hiện tại
        res.append(s)
        q.append(s + "0")                # Đẩy 2 số con vào cuối hàng đợi
        q.append(s + "1")
    print(' '.join(res))`
    }
  ],
  problems: [
    {
      id: 'p3-infix-postfix',
      title: 'Bài 3.1 (Stack kinh điển): Chuyển Trung tố → Hậu tố & Tính giá trị Hậu tố',
      recommended: 'python',
      recommendText: '🐍 Python cực gọn & ít lỗi chuỗi (C++ cũng tốt)',
      complexity: 'O(N)',
      meaning:
        'Chuyển biểu thức trung tố như <code>(A+B)*C-D</code> sang hậu tố <code>AB+C*D-</code> (thuật toán Shunting-Yard) và tính giá trị biểu thức hậu tố. Đề thi cực hay ra các biến thể: kiểm tra ngoặc đúng, chuyển Hậu tố → Tiền tố, hoặc tính giá trị biểu thức trung tố có số nhiều chữ số.',
      howItWorks: [
        '<strong>Chuyển Trung tố → Hậu tố:</strong> Duyệt từng ký tự <code>c</code>:',
        '• Nếu <code>c</code> là toán hạng (chữ/số): đưa thẳng vào kết quả <code>res</code>.',
        '• Nếu <code>c == \'(\'</code>: đẩy vào stack.',
        '• Nếu <code>c == \')\'</code>: pop từ stack đưa vào <code>res</code> cho tới khi gặp <code>\'(\'</code> thì pop bỏ <code>\'(\'</code>.',
        '• Nếu <code>c</code> là toán tử <code>+ - * / ^</code>: chừng nào đỉnh stack có độ ưu tiên <code>>=</code> độ ưu tiên của <code>c</code> (riêng <code>^</code> kết hợp phải nên dùng <code>></code>), pop đưa vào <code>res</code>; cuối cùng đẩy <code>c</code> vào stack.',
        '<strong>Tính giá trị Hậu tố:</strong> Gặp số thì đẩy vào stack; gặp toán tử thì pop 2 số (<strong>chú ý thứ tự:</strong> số pop trước là <code>b</code> — toán hạng phải, số pop sau là <code>a</code> — toán hạng trái), tính <code>a op b</code> rồi đẩy lại vào stack!'
      ],
      langNote:
        'Python xử lý chuỗi, tách số nhiều chữ số và số nguyên lớn cực kỳ nhẹ nhàng (không sợ tràn số khi tính <code>a^b</code> hay nhân nhiều số lớn, không dính lỗi <code>cin.ignore()</code>).',
      cpp: `#include <bits/stdc++.h>
using namespace std;

int prec(char op) {
    if (op == '^') return 3;
    if (op == '*' || op == '/') return 2;
    if (op == '+' || op == '-') return 1;
    return 0;
}

string infixToPostfix(const string& s) {
    stack<char> st;
    string res;
    for (char c : s) {
        if (c == ' ') continue;
        if (isalnum(c)) {
            res += c;
        } else if (c == '(') {
            st.push(c);
        } else if (c == ')') {
            while (!st.empty() && st.top() != '(') {
                res += st.top(); st.pop();
            }
            if (!st.empty()) st.pop(); // Bỏ '('
        } else {
            while (!st.empty() && st.top() != '(' &&
                   (prec(st.top()) > prec(c) || (prec(st.top()) == prec(c) && c != '^'))) {
                res += st.top(); st.pop();
            }
            st.push(c);
        }
    }
    while (!st.empty()) {
        if (st.top() != '(') res += st.top();
        st.pop();
    }
    return res;
}

long long evalPostfix(const string& post) {
    stack<long long> st;
    for (char c : post) {
        if (isdigit(c)) {
            st.push(c - '0');
        } else {
            long long b = st.top(); st.pop(); // Toán hạng PHẢI pop trước!
            long long a = st.top(); st.pop(); // Toán hạng TRÁI pop sau!
            if (c == '+') st.push(a + b);
            else if (c == '-') st.push(a - b);
            else if (c == '*') st.push(a * b);
            else if (c == '/') st.push(a / b);
        }
    }
    return st.top();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int T; cin >> T;
    while (T--) {
        string s; cin >> s;
        cout << infixToPostfix(s) << '\\n';
    }
}`,
      python: `import sys

def prec(op):
    if op == '^': return 3
    if op in ('*', '/'): return 2
    if op in ('+', '-'): return 1
    return 0

def infix_to_postfix(s):
    st = []
    res = []
    for c in s:
        if c == ' ':
            continue
        if c.isalnum():
            res.append(c)
        elif c == '(':
            st.append(c)
        elif c == ')':
            while st and st[-1] != '(':
                res.append(st.pop())
            if st:
                st.pop() # Bỏ '('
        else:
            while st and st[-1] != '(' and (
                prec(st[-1]) > prec(c) or (prec(st[-1]) == prec(c) and c != '^')
            ):
                res.append(st.pop())
            st.append(c)
    while st:
        top = st.pop()
        if top != '(':
            res.append(top)
    return ''.join(res)

def eval_postfix(post):
    st = []
    for c in post:
        if c.isdigit():
            st.append(int(c))
        else:
            b = st.pop() # Toán hạng PHẢI
            a = st.pop() # Toán hạng TRÁI
            if c == '+': st.append(a + b)
            elif c == '-': st.append(a - b)
            elif c == '*': st.append(a * b)
            elif c == '/': st.append(int(a / b)) # Chia nguyên hướng về 0 giống C++!
    return st[-1]

def solve():
    data = sys.stdin.read().split()
    if not data: return
    T = int(data[0])
    out = [infix_to_postfix(data[i]) for i in range(1, T + 1)]
    sys.stdout.write('\\n'.join(out))

if __name__ == '__main__':
    solve()`,
      pitfalls: [
        '<strong>Cạm bẫy chia số âm trong Python:</strong> <code>-3 // 2 == -2</code> trong Python nhưng trong C++ là <code>-1</code>! Để giống C++ (làm tròn về 0), dùng <code>int(a / b)</code>.',
        '<strong>Nhầm thứ tự <code>a</code> và <code>b</code>:</strong> Khi tính <code>a - b</code> hoặc <code>a / b</code> trong hậu tố, phần tử pop ra ĐẦU TIÊN luôn là <code>b</code> (bên phải). Riêng với biểu thức <em>Tiền tố (Prefix)</em> thì duyệt từ PHẢI sang TRÁI, khi đó phần tử pop đầu tiên lại là <code>a</code>!',
        'Kiểm tra xem đề có số <em>nhiều chữ số</em> (như <code>12+34</code>) hay chỉ 1 chữ số/chữ cái để biết có cần gom chữ số thành token không.'
      ]
    },
    {
      id: 'p3-monotonic-stack',
      title: 'Bài 3.2 (Monotonic Stack): Phần tử lớn hơn đầu tiên bên phải & Hình chữ nhật lớn nhất',
      recommended: 'both',
      recommendText: 'Cả 2 đều O(N) siêu nhanh',
      complexity: 'O(N) thời gian · O(N) bộ nhớ',
      meaning:
        '<strong>Dạng 1 (Next Greater Element):</strong> Với mỗi phần tử A[i], tìm phần tử đầu tiên bên phải lớn hơn A[i] (nếu không có in -1).<br/><strong>Dạng 2 (Histogram):</strong> Cho N cột có chiều cao H[i], tìm diện tích hình chữ nhật lớn nhất tạo bởi các cột liên tiếp.',
      howItWorks: [
        '<strong>Nguyên lý Ngăn xếp đơn điệu (O(N)):</strong> Mỗi phần tử chỉ được <code>push</code> vào stack đúng 1 lần và <code>pop</code> ra tối đa 1 lần ⇒ tổng cộng tối đa 2N thao tác!',
        '<strong>Next Greater Element:</strong> Duyệt từ <em>phải sang trái</em> (hoặc trái sang phải lưu chỉ số). Khi duyệt từ phải sang trái: pop tất cả phần tử trên đỉnh stack mà <code>≤ A[i]</code> (vì chúng bị A[i] che khuất, không bao giờ là đáp án cho các phần tử bên trái nữa). Khi đó đỉnh stack chính là đáp án của <code>A[i]</code>!',
        '<strong>Hình chữ nhật lớn nhất (Histogram):</strong> Với mỗi cột <code>i</code>, tìm cột thấp hơn gần nhất bên trái <code>L[i]</code> và bên phải <code>R[i]</code> bằng Monotonic Stack tăng dần. Diện tích cực đại với chiều cao <code>H[i]</code> là <code>H[i] × (R[i] - L[i] - 1)</code>.'
      ],
      langNote:
        'Với N = 10⁵, thuật toán O(N) chạy dưới 0.1s ở cả C++ và Python. Chú ý diện tích hình chữ nhật có thể lên tới <code>10⁵ × 10⁹ = 10¹⁴</code> ⇒ C++ PHẢI dùng <code>long long</code>!',
      cpp: `#include <bits/stdc++.h>
using namespace std;
using ll = long long;

// 1. Phần tử lớn hơn đầu tiên bên phải (Next Greater Element)
vector<ll> nextGreater(const vector<ll>& a) {
    int n = a.size();
    vector<ll> res(n, -1);
    stack<ll> st;
    for (int i = n - 1; i >= 0; i--) {
        while (!st.empty() && st.top() <= a[i]) st.pop();
        if (!st.empty()) res[i] = st.top();
        st.push(a[i]);
    }
    return res;
}

// 2. Diện tích hình chữ nhật lớn nhất (Largest Rectangle in Histogram)
ll largestRectangle(const vector<ll>& h) {
    int n = h.size();
    stack<int> st; // Lưu chỉ số sao cho h[st] tăng dần
    ll maxArea = 0;
    for (int i = 0; i <= n; i++) {
        ll curH = (i == n) ? 0 : h[i]; // Thêm cột 0 ở cuối để xả sạch stack
        while (!st.empty() && h[st.top()] >= curH) {
            ll height = h[st.top()];
            st.pop();
            int width = st.empty() ? i : (i - st.top() - 1);
            maxArea = max(maxArea, height * width);
        }
        st.push(i);
    }
    return maxArea;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int T; cin >> T;
    while (T--) {
        int n; cin >> n;
        vector<ll> h(n);
        for (ll &x : h) cin >> x;
        cout << largestRectangle(h) << '\\n';
    }
}`,
      python: `import sys

# 1. Phần tử lớn hơn đầu tiên bên phải
def next_greater(a):
    n = len(a)
    res = [-1] * n
    st = []
    for i in range(n - 1, -1, -1):
        while st and st[-1] <= a[i]:
            st.pop()
        if st:
            res[i] = st[-1]
        st.append(a[i])
    return res

# 2. Diện tích hình chữ nhật lớn nhất (Histogram)
def largest_rectangle(h):
    n = len(h)
    st = []
    max_area = 0
    for i in range(n + 1):
        cur_h = 0 if i == n else h[i]
        while st and h[st[-1]] >= cur_h:
            height = h[st.pop()]
            width = i if not st else (i - st[-1] - 1)
            area = height * width
            if area > max_area:
                max_area = area
        st.append(i)
    return max_area

def solve():
    data = sys.stdin.read().split()
    if not data: return
    idx = 0
    T = int(data[idx]); idx += 1
    out = []
    for _ in range(T):
        n = int(data[idx]); idx += 1
        h = [int(data[idx + i]) for i in range(n)]; idx += n
        out.append(str(largest_rectangle(h)))
    sys.stdout.write('\\n'.join(out))

if __name__ == '__main__':
    solve()`,
      pitfalls: [
        '<strong>Mẹo cột 0 ảo ở cuối Histogram:</strong> Chạy vòng <code>for</code> tới <code>i == n</code> với chiều cao <code>0</code> giúp tự động tính và xả sạch mọi cột còn sót trong stack mà không cần viết thêm vòng <code>while</code> thứ hai!',
        'Trong C++, <code>height * width</code> phải là <code>long long</code> vì <code>10⁹ × 10⁵</code> chắc chắn tràn <code>int</code>.'
      ]
    },
    {
      id: 'p3-queue-bdn-locphat',
      title: 'Bài 3.3 (Queue sinh số — "Sân nhà" của Python): Số BDN / Số 0 và 9 chia hết cho N',
      recommended: 'python',
      recommendText: '🐍 Python AC cực dễ (không sợ tràn BigInt!)',
      complexity: 'O(số trạng thái sinh ra)',
      meaning:
        '<strong>Bài 1:</strong> Tìm số nguyên dương nhỏ nhất chỉ gồm chữ số <code>0</code> và <code>9</code> (hoặc <code>0</code> và <code>1</code> — số BDN) sao cho chia hết cho <code>N</code>.<br/><strong>Bài 2:</strong> Liệt kê tất cả các số lộc phát (chỉ gồm 6 và 8) có không quá <code>N</code> chữ số theo thứ tự giảm dần.',
      howItWorks: [
        '<strong>Cơ chế BFS sinh số tăng dần tự nhiên:</strong> Bắt đầu bằng việc đẩy chữ số đầu (<code>"9"</code> hoặc <code>"1"</code>) vào Queue.',
        'Ở mỗi bước, lấy phần tử đầu <code>x</code> ra khỏi Queue. Vì Queue hoạt động theo FIFO, các số lấy ra đảm bảo <strong>tăng dần nghiêm ngặt</strong>! Số đầu tiên chia hết cho <code>N</code> chính là số nhỏ nhất cần tìm!',
        'Nếu chưa thỏa mãn, sinh 2 số kế tiếp bằng cách nối thêm <code>\'0\'</code> và <code>\'9\'</code> (tức <code>x*10</code> và <code>x*10 + 9</code>) rồi đẩy vào cuối Queue.',
        '<strong>Tối ưu tối thượng cho bài chia hết cho N:</strong> Nếu N lớn (như N = 999), số kết quả có thể có tới 30–50 chữ số (vượt xa <code>long long</code> của C++!). Dùng mảng đánh dấu <code>visited_rem[r]</code> theo <em>số dư khi chia N</em> để mỗi số dư chỉ thăm đúng 1 lần ⇒ chạy tối đa N bước!'
      ],
      langNote:
        'Đây chính là ví dụ điển hình nhất của câu "Python AC được còn C++ lại WA/TLE"! Với các số BDN/số 0-9 lên tới 25–40 chữ số, C++ dùng <code>unsigned long long</code> vẫn bị tràn số (chỉ chứa tối đa 19 chữ số), còn Python dùng thẳng <code>int</code> vô hạn chữ số hoặc <code>string</code> cực gọn!',
      cpp: `#include <bits/stdc++.h>
using namespace std;

// Tìm số nguyên dương nhỏ nhất chỉ gồm '0' và '9' chia hết cho N
// Dùng BFS theo số dư (mod N) -> hoạt động kể cả khi kết quả có 50+ chữ số!
string smallest09Multiple(int n) {
    queue<pair<string, int>> q;
    vector<bool> vis(n, false);

    int r0 = 9 % n;
    q.push({"9", r0});
    vis[r0] = true;

    while (!q.empty()) {
        auto [num, rem] = q.front();
        q.pop();
        if (rem == 0) return num;

        for (int d : {0, 9}) {
            int nr = (rem * 10 + d) % n;
            if (!vis[nr]) {
                vis[nr] = true;
                q.push({num + char('0' + d), nr});
            }
        }
    }
    return "";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int T; cin >> T;
    while (T--) {
        int n; cin >> n;
        cout << smallest09Multiple(n) << '\\n';
    }
}`,
      python: `import sys
from collections import deque

# Tìm số nguyên dương nhỏ nhất chỉ gồm '0' và '9' chia hết cho N
# Dùng BFS theo số dư (mod N) -> O(N) siêu nhanh và không bao giờ tràn số!
def smallest_09_multiple(n):
    q = deque([("9", 9 % n)])
    vis = [False] * n
    vis[9 % n] = True

    while q:
        num, rem = q.popleft()
        if rem == 0:
            return num
        for d in (0, 9):
            nr = (rem * 10 + d) % n
            if not vis[nr]:
                vis[nr] = True
                q.append((num + str(d), nr))
    return ""

def solve():
    data = sys.stdin.read().split()
    if not data: return
    T = int(data[0])
    out = [smallest_09_multiple(int(data[i])) for i in range(1, T + 1)]
    sys.stdout.write('\\n'.join(out))

if __name__ == '__main__':
    solve()`,
      pitfalls: [
        '<strong>Cạm bẫy nếu không dùng mảng <code>vis[rem]</code>:</strong> Nếu bạn cứ đẩy <code>x*10</code> và <code>x*10+9</code> mà không đánh dấu số dư, với <code>N = 199</code> cây BFS sẽ bùng nổ lên hàng triệu nút gây TLE/MLE! Thêm <code>vis[rem]</code> giúp bài toán giảm về đúng <strong>O(N)</strong>.',
        '<strong>Với bài Số lộc phát (6 & 8) có ≤ N chữ số:</strong> Đẩy <code>"6"</code>, <code>"8"</code> vào queue, mỗi lần pop ra lưu vào danh sách <code>ans</code>, nếu <code>len(s) < N</code> thì đẩy <code>s+"6"</code> và <code>s+"8"</code>. Cuối cùng đảo ngược <code>ans</code> để in giảm dần.'
      ]
    },
    {
      id: 'p3-queue-st',
      title: 'Bài 3.4 (Queue BFS trạng thái): Biến đổi số S thành T ít bước nhất',
      recommended: 'both',
      recommendText: 'Cả 2 đều AC gọn trong 20 dòng',
      complexity: 'O(max(S, T))',
      meaning:
        'Cho 2 số nguyên dương S và T (≤ 10⁴). Mỗi bước chỉ được thực hiện 1 trong 2 thao tác: (a) Trừ S đi 1, hoặc (b) Nhân S với 2. Tìm số bước ít nhất để biến S thành T.',
      howItWorks: [
        'Mỗi số nguyên là 1 đỉnh của đồ thị không trọng số. Phép biến đổi tạo ra cạnh có hướng tới <code>u - 1</code> và <code>u * 2</code>.',
        'Vì mọi thao tác đều tốn 1 bước (trọng số bằng 1), <strong>BFS bằng Queue</strong> đảm bảo lần đầu tiên chạm tới <code>T</code> chính là số bước ít nhất!',
        '<strong>Cắt biên cực quan trọng:</strong> Nếu <code>u >= T</code> thì KHÔNG bao giờ cần nhân 2 nữa (vì chỉ có thể trừ đi 1 để về T). Do đó không gian trạng thái chỉ cần giới hạn trong khoảng <code>[1, 2 * max(S, T)]</code>.'
      ],
      langNote:
        'Bài này chạy rất ít trạng thái (≤ 20,000), cả C++ và Python đều AC dưới 0.05s. Nhớ dùng <code>deque</code> trong Python!',
      cpp: `#include <bits/stdc++.h>
using namespace std;

int minSteps(int S, int T) {
    if (S >= T) return S - T; // Chỉ có cách trừ 1 liên tiếp
    int limit = T * 2;
    vector<int> dist(limit + 1, -1);
    queue<int> q;
    q.push(S);
    dist[S] = 0;

    while (!q.empty()) {
        int u = q.front(); q.pop();
        if (u == T) return dist[u];

        if (u - 1 > 0 && dist[u - 1] == -1) {
            dist[u - 1] = dist[u] + 1;
            q.push(u - 1);
        }
        if (u < T && u * 2 <= limit && dist[u * 2] == -1) {
            dist[u * 2] = dist[u] + 1;
            q.push(u * 2);
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int Q; cin >> Q;
    while (Q--) {
        int S, T; cin >> S >> T;
        cout << minSteps(S, T) << '\\n';
    }
}`,
      python: `import sys
from collections import deque

def min_steps(S, T):
    if S >= T:
        return S - T
    limit = T * 2
    dist = [-1] * (limit + 1)
    dist[S] = 0
    q = deque([S])

    while q:
        u = q.popleft()
        if u == T:
            return dist[u]
        if u - 1 > 0 and dist[u - 1] == -1:
            dist[u - 1] = dist[u] + 1
            q.append(u - 1)
        if u < T and u * 2 <= limit and dist[u * 2] == -1:
            dist[u * 2] = dist[u] + 1
            q.append(u * 2)
    return -1

def solve():
    data = sys.stdin.read().split()
    if not data: return
    Q = int(data[0])
    idx = 1
    out = []
    for _ in range(Q):
        S = int(data[idx]); T = int(data[idx + 1]); idx += 2
        out.append(str(min_steps(S, T)))
    sys.stdout.write('\\n'.join(out))

if __name__ == '__main__':
    solve()`,
      pitfalls: [
        'Quên kiểm tra trường hợp <code>S >= T</code> ngay từ đầu sẽ khiến mảng <code>dist</code> kích thước <code>T * 2</code> bị tràn chỉ số khi truy cập <code>dist[S]</code> (RE)!',
        '<strong>Mẹo mở rộng cho bài Biến đổi số tự nhiên về 1</strong> (giảm 1 hoặc chia cho ước lớn hơn): dùng <code>set</code> / <code>unordered_set</code> để đánh dấu <code>visited</code> thay vì mảng cố định.'
      ]
    }
  ]
});
