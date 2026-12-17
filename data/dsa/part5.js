window.DSA_SECTIONS = window.DSA_SECTIONS || [];

window.DSA_SECTIONS.push({
  id: 'part5',
  navNum: '5',
  navTitle: 'Cây nhị phân (Thường, BST, AVL)',
  navSub: 'Duyệt cây, BST Chèn/Xóa, 4 phép xoay AVL',
  badge: 'Phần 5 / 5 · Đề thi INT1306',
  title: 'Phần 5: Cấu trúc dữ liệu Cây nhị phân (Thường, Cây tìm kiếm BST, Cây cân bằng AVL)',
  description:
    'Câu 5 là câu chốt hạ mục tiêu 9–10 điểm. Đề thường cho 1 trong 3 loại cây: (1) Cây nhị phân thường (dựng cây từ danh sách cạnh u v L/R, duyệt mức/xoắn ốc, kiểm tra lá cùng mức, tổng đường đi lớn nhất), (2) BST (xây dựng từ mảng/Preorder, chèn/xóa, đếm lá/độ sâu), hoặc (3) Cây tìm kiếm cân bằng AVL (xây dựng cây cân bằng từ mảng hoặc tự cân bằng bằng 4 phép xoay LL, RR, LR, RL).',
  chips: ['Cây nhị phân thường', 'Duyệt Level-order / Spiral', 'BST (Chèn, Xóa, Duyệt)', 'AVL (4 phép xoay LL/RR/LR/RL)'],
  theoryBlocks: [
    {
      title: '1. Cây nhị phân thường — 4 phép duyệt (NLR, LNR, LRN, BFS) & Đệ quy trên cây',
      tag: 'Gốc rễ của mọi bài Cây',
      html: `
        <p><strong>Bản chất:</strong> Mọi bài toán trên cây nhị phân đều dựa vào tính đệ quy tự nhiên: <em>mỗi nút gốc đều nối với 2 cây con độc lập (Trái và Phải)</em>. Sự khác nhau duy nhất giữa 3 phép duyệt DFS chỉ là <strong>vị trí đặt lệnh in giá trị nút gốc</strong>:</p>
        <ul>
          <li><strong>Preorder (NLR):</strong> In <em>trước</em> khi đi xuống 2 con (Gốc → Trái → Phải).</li>
          <li><strong>Inorder (LNR):</strong> In ở <em>giữa</em> 2 lời gọi đệ quy (Trái → Gốc → Phải) ⇒ trên BST sẽ ra dãy <strong>tăng dần</strong>!</li>
          <li><strong>Postorder (LRN):</strong> In <em>sau cùng</em> khi đã xử lý xong 2 con (Trái → Phải → Gốc) ⇒ dùng khi cần tổng hợp kết quả từ lá lên gốc (chiều cao, tổng cây con, xóa cây).</li>
          <li><strong>Level-order (BFS):</strong> Dùng <code>Queue</code> duyệt từng tầng từ trên xuống dưới, trái sang phải.</li>
        </ul>
      `,
      visualTitle: '🌳 Minh họa trực quan 4 phép duyệt trên cùng 1 cây nhị phân tìm kiếm (BST)',
      visualHtml: `
        <svg viewBox="0 0 740 155" width="100%" style="max-width:720px; height:auto; display:block; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <!-- Tree -->
          <line x1="135" y1="30" x2="75" y2="80" stroke="#94a3b8" stroke-width="2"/>
          <line x1="135" y1="30" x2="195" y2="80" stroke="#94a3b8" stroke-width="2"/>
          <line x1="75" y1="80" x2="40" y2="132" stroke="#94a3b8" stroke-width="2"/>
          <line x1="75" y1="80" x2="110" y2="132" stroke="#94a3b8" stroke-width="2"/>

          <circle cx="135" cy="30" r="17" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
          <text x="135" y="35" text-anchor="middle" font-size="13" font-weight="700" fill="#1e40af">10</text>
          <circle cx="75" cy="80" r="17" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
          <text x="75" y="85" text-anchor="middle" font-size="13" font-weight="700" fill="#3730a3">5</text>
          <circle cx="195" cy="80" r="17" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <text x="195" y="85" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">15</text>
          <circle cx="40" cy="132" r="17" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <text x="40" y="137" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">2</text>
          <circle cx="110" cy="132" r="17" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <text x="110" y="137" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">7</text>

          <!-- Results -->
          <g font-family="JetBrains Mono, monospace" font-size="12.5" fill="currentColor">
            <text x="260" y="34" font-weight="700">Preorder (NLR):   10  5  2  7  15   (Gốc đứng đầu)</text>
            <text x="260" y="68" font-weight="700">Inorder  (LNR):   2   5  7  10 15   (Tăng dần trên BST!)</text>
            <text x="260" y="102" font-weight="700">Postorder(LRN):   2   7  5  15 10   (Gốc đứng cuối)</text>
            <text x="260" y="136" font-weight="700">Level-order:      10  5  15 2  7    (Theo từng tầng BFS)</text>
          </g>
        </svg>
      `,
      codeCaption: 'Đoạn code ngắn minh họa 3 phép duyệt DFS + hàm tính Chiều cao & Đếm số nút lá (dùng lại liên tục trong đề thi)',
      cpp: `// 1. Chỉ đổi vị trí lệnh cout là có ngay 3 phép duyệt!
void dfs(Node* u) {
    if (!u) return;
    // cout << u->val << ' ';   // Bật dòng này -> Preorder (NLR)
    dfs(u->left);
    // cout << u->val << ' ';   // Bật dòng này -> Inorder  (LNR)
    dfs(u->right);
    // cout << u->val << ' ';   // Bật dòng này -> Postorder(LRN)
}

// 2. Tính chiều cao cây (Postorder: lấy kết quả từ 2 con cộng thêm 1)
int height(Node* u) {
    if (!u) return 0; // Nếu đề tính chiều cao theo SỐ CẠNH -> đổi 0 thành -1
    return 1 + max(height(u->left), height(u->right));
}

// 3. Đếm số nút lá (nút không có cả con trái lẫn con phải)
int countLeaves(Node* u) {
    if (!u) return 0;
    if (!u->left && !u->right) return 1;
    return countLeaves(u->left) + countLeaves(u->right);
}`,
      python: `# 1. Chỉ đổi vị trí lệnh print là có ngay 3 phép duyệt!
def dfs(u):
    if not u:
        return
    # print(u.val, end=' ')     # Bật dòng này -> Preorder (NLR)
    dfs(u.left)
    # print(u.val, end=' ')     # Bật dòng này -> Inorder  (LNR)
    dfs(u.right)
    # print(u.val, end=' ')     # Bật dòng này -> Postorder(LRN)

# 2. Tính chiều cao cây (theo số nút; đổi 0 -> -1 nếu tính theo số cạnh)
def height(u):
    if not u:
        return 0
    return 1 + max(height(u.left), height(u.right))

# 3. Đếm số nút lá
def count_leaves(u):
    if not u:
        return 0
    if not u.left and not u.right:
        return 1
    return count_leaves(u.left) + count_leaves(u.right)`
    },
    {
      title: '2. Cây nhị phân tìm kiếm (BST) — Chèn, Xóa 3 trường hợp & Dựng BST cân bằng từ mảng',
      tag: 'Left < Root < Right',
      html: `
        <ul>
          <li><strong>Bất biến vàng của BST:</strong> Với mọi nút <code>u</code>, <strong>tất cả</strong> nút thuộc cây con trái đều <code>&lt; u.val</code> và <strong>tất cả</strong> nút thuộc cây con phải đều <code>&gt; u.val</code>.</li>
          <li><strong>Tại sao Xóa nút có 2 con lại thay bằng "nút nhỏ nhất bên phải" (Inorder Successor)?</strong> Vì nút nhỏ nhất bên phải là phần tử <em>lớn hơn gần nhất</em> với nút bị xóa — đưa nó lên thay thế sẽ giữ nguyên 100% tính chất <code>Left &lt; Root &lt; Right</code>, đồng thời nút đó chắc chắn <strong>không có con trái</strong> nên xóa nó đi cực dễ!</li>
          <li><strong>Mẹo tủ phòng thi — Dựng cây tìm kiếm cân bằng từ mảng A bất kỳ:</strong> Sort mảng tăng dần, chọn phần tử giữa <code>mid = (l + r) / 2</code> làm gốc, rồi đệ quy tạo 2 cây con từ 2 nửa trái/phải!</li>
        </ul>
      `,
      codeCaption: '6 dòng code dựng Cây tìm kiếm cân bằng từ mảng đã sắp xếp (xuất hiện cực nhiều trong đề INT1306!)',
      cpp: `// Mảng a đã được sort(a.begin(), a.end()) tăng dần
Node* buildBalancedBST(const vector<int>& a, int l, int r) {
    if (l > r) return nullptr;
    int mid = l + (r - l) / 2;         // Luôn chọn phần tử giữa làm gốc -> cân bằng!
    Node* root = new Node(a[mid]);
    root->left  = buildBalancedBST(a, l, mid - 1);
    root->right = buildBalancedBST(a, mid + 1, r);
    return root;
}`,
      python: `# Mảng a đã được a.sort() tăng dần
def build_balanced_bst(a, l, r):
    if l > r:
        return None
    mid = (l + r) // 2                 # Chọn phần tử giữa làm gốc -> cây cân bằng tuyệt đối!
    root = Node(a[mid])
    root.left  = build_balanced_bst(a, l, mid - 1)
    root.right = build_balanced_bst(a, mid + 1, r)
    return root`
    },
    {
      title: '3. Cây tìm kiếm cân bằng (AVL Tree) — Hệ số cân bằng BF & Bí quyết nhớ 4 phép xoay',
      tag: 'O(log N) đảm bảo · 4 phép xoay',
      html: `
        <p><strong>Vấn đề của BST thường:</strong> Nếu chèn dãy đã sắp xếp <code>1, 2, 3, 4, 5</code>, BST bị suy biến thành danh sách liên kết sâu <code>O(N)</code>. <strong>Cây AVL</strong> khắc phục bằng cách ép tại mọi nút: <code>BF = height(left) - height(right) ∈ {-1, 0, 1}</code>.</p>
        <p style="margin-top:6px;"><strong>Bảng tra cứu nhanh 4 trường hợp mất cân bằng sau khi chèn <code>val</code>:</strong></p>
      `,
      visualTitle: '🧭 Bảng tra cứu 4 trường hợp xoay AVL (Chỉ cần thuộc hàm rotateRight, đổi left ↔ right là ra rotateLeft!)',
      visualHtml: `
        <table class="trace-table">
          <thead>
            <tr><th>Trường hợp</th><th>Điều kiện nhận diện</th><th>Hình dạng</th><th>Cách xử lý (Phép xoay)</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>LL</strong> (Trái - Trái)</td><td><code>BF &gt; 1</code> và <code>val &lt; left.val</code></td><td>Thẳng hàng sang trái</td><td class="hl-green">1 lần: <code>rotateRight(node)</code></td></tr>
            <tr><td><strong>RR</strong> (Phải - Phải)</td><td><code>BF &lt; -1</code> và <code>val &gt; right.val</code></td><td>Thẳng hàng sang phải</td><td class="hl-green">1 lần: <code>rotateLeft(node)</code></td></tr>
            <tr><td><strong>LR</strong> (Trái - Phải)</td><td><code>BF &gt; 1</code> và <code>val &gt; left.val</code></td><td>Zic-zac trái → phải</td><td class="hl-cell">2 lần: <code>node.left = rotateLeft(node.left)</code> rồi <code>rotateRight(node)</code></td></tr>
            <tr><td><strong>RL</strong> (Phải - Trái)</td><td><code>BF &lt; -1</code> và <code>val &lt; right.val</code></td><td>Zic-zac phải → trái</td><td class="hl-cell">2 lần: <code>node.right = rotateRight(node.right)</code> rồi <code>rotateLeft(node)</code></td></tr>
          </tbody>
        </table>
      `,
      codeCaption: 'Giải phẫu 5 dòng của hàm Xoay Phải (rotateRight) — nền tảng của toàn bộ cây AVL',
      cpp: `Node* rotateRight(Node* y) {
    Node* x = y->left;     // 1. x (con trái của y) sẽ leo lên làm gốc mới
    Node* T2 = x->right;   // 2. Giữ lại cây con phải T2 của x để không bị mất

    x->right = y;          // 3. Kéo y xuống làm con phải của x
    y->left = T2;          // 4. Gắn T2 vào chỗ trống (con trái mới của y)

    updateH(y);            // 5. Cập nhật chiều cao nút DƯỚI (y) TRƯỚC, rồi mới tới gốc mới (x)!
    updateH(x);
    return x;              // Trả về gốc mới x
}`,
      python: `def rotate_right(y):
    x = y.left             # 1. x (con trái của y) leo lên làm gốc mới
    T2 = x.right           # 2. Giữ lại cây con phải T2 của x

    x.right = y            # 3. Hạ y xuống làm con phải của x
    y.left = T2            # 4. Chuyển T2 sang làm con trái của y

    update_h(y)            # 5. Cập nhật chiều cao y (dưới) TRƯỚC, x (trên) SAU!
    update_h(x)
    return x               # Trả về gốc mới x`
    }
  ],
  customHtml: `
    <div class="diagram-box">
      <svg viewBox="0 0 760 200" width="100%" style="max-width:740px; height:auto;" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
          </marker>
        </defs>
        <!-- Left: LL -> Rotate Right -->
        <text x="175" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Lệch LL (BF = +2) → Xoay Phải (Right Rotate)</text>
        <!-- Before LL -->
        <line x1="110" y1="55" x2="72" y2="105" stroke="#94a3b8" stroke-width="2"/>
        <line x1="72" y1="105" x2="40" y2="155" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="110" cy="55" r="18" fill="#fee2e2" stroke="#ef4444" stroke-width="2"/>
        <text x="110" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="#991b1b">z</text>
        <circle cx="72" cy="105" r="18" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
        <text x="72" y="110" text-anchor="middle" font-size="13" font-weight="700" fill="#1e40af">y</text>
        <circle cx="40" cy="155" r="18" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
        <text x="40" y="160" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">x</text>

        <line x1="145" y1="105" x2="200" y2="105" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow)"/>

        <!-- After LL -->
        <line x1="275" y1="70" x2="230" y2="135" stroke="#94a3b8" stroke-width="2"/>
        <line x1="275" y1="70" x2="320" y2="135" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="275" cy="70" r="18" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
        <text x="275" y="75" text-anchor="middle" font-size="13" font-weight="700" fill="#1e40af">y</text>
        <circle cx="230" cy="135" r="18" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
        <text x="230" y="140" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">x</text>
        <circle cx="320" cy="135" r="18" fill="#fee2e2" stroke="#ef4444" stroke-width="2"/>
        <text x="320" y="140" text-anchor="middle" font-size="13" font-weight="700" fill="#991b1b">z</text>

        <!-- Divider -->
        <line x1="380" y1="20" x2="380" y2="185" stroke="#cbd5e1" stroke-dasharray="5,5" stroke-width="1.5"/>

        <!-- Right: LR -> Left then Right -->
        <text x="575" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Lệch LR (Zic-zac) → Xoay Trái y, rồi Xoay Phải z</text>
        <!-- Before LR -->
        <line x1="485" y1="55" x2="445" y2="105" stroke="#94a3b8" stroke-width="2"/>
        <line x1="445" y1="105" x2="485" y2="155" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="485" cy="55" r="18" fill="#fee2e2" stroke="#ef4444" stroke-width="2"/>
        <text x="485" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="#991b1b">z</text>
        <circle cx="445" cy="105" r="18" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
        <text x="445" y="110" text-anchor="middle" font-size="13" font-weight="700" fill="#1e40af">y</text>
        <circle cx="485" cy="155" r="18" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
        <text x="485" y="160" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">x</text>

        <line x1="520" y1="105" x2="575" y2="105" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow)"/>

        <!-- After LR -->
        <line x1="655" y1="70" x2="610" y2="135" stroke="#94a3b8" stroke-width="2"/>
        <line x1="655" y1="70" x2="700" y2="135" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="655" cy="70" r="18" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
        <text x="655" y="75" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">x</text>
        <circle cx="610" cy="135" r="18" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
        <text x="610" y="140" text-anchor="middle" font-size="13" font-weight="700" fill="#1e40af">y</text>
        <circle cx="700" cy="135" r="18" fill="#fee2e2" stroke="#ef4444" stroke-width="2"/>
        <text x="700" y="140" text-anchor="middle" font-size="13" font-weight="700" fill="#991b1b">z</text>
      </svg>
      <div class="diagram-caption">Mẹo nhớ siêu nhanh: Thẳng hàng (LL / RR) → xoay 1 lần (nút giữa <code>y</code> lên làm gốc). Zic-zac (LR / RL) → xoay 2 lần (nút dưới cùng <code>x</code> lên làm gốc)!</div>
    </div>
  `,
  problems: [
    {
      id: 'p5-binary-tree-build',
      title: 'Bài 5.1 (Cây nhị phân thường): Dựng cây O(N) từ danh sách cạnh (u, v, L/R) & Duyệt Level-order / Kiểm tra lá cùng mức',
      recommended: 'both',
      recommendText: 'Cả 2 đều sạch & chạy O(N)',
      complexity: 'O(N) thời gian · O(N) bộ nhớ',
      meaning:
        'Đề PTIT cực kỳ hay cho cây nhị phân dưới dạng N bộ ba <code>(u, v, dir)</code> nghĩa là <code>v</code> là con trái (<code>L</code>) hoặc con phải (<code>R</code>) của <code>u</code>. Yêu cầu: duyệt theo mức (Level-order), duyệt xoắn ốc (Spiral-order), hoặc kiểm tra xem tất cả các nút lá có cùng mức (độ sâu) hay không.',
      howItWorks: [
        '<strong>Bước 1 (Dựng cây trong O(N)):</strong> Dùng bảng băm <code>nodes[val]</code> lưu con trỏ tới nút có giá trị <code>val</code>. Khi đọc <code>(u, v, dir)</code>: nếu <code>u</code> chưa tồn tại thì tạo mới (và cạnh đầu tiên có <code>u</code> chính là gốc <code>root</code>); tạo nút <code>v</code> rồi gắn vào <code>nodes[u]-&gt;left</code> hoặc <code>right</code>.',
        '<strong>Bước 2 (Level-order / Kiểm tra lá cùng mức):</strong> Dùng Queue BFS lưu cặp <code>(node, level)</code>. Mỗi khi gặp nút lá (<code>!left &amp;&amp; !right</code>), ghi nhận <code>leafLevel</code> của lá đầu tiên; nếu có lá khác có <code>level != leafLevel</code> ⇒ trả về <code>0</code> (không cùng mức)!'
      ],
      langNote:
        'Python viết class <code>Node</code> + <code>dict</code> cực kỳ ngắn, không bao giờ bị lỗi con trỏ hay rò rỉ bộ nhớ (Memory Leak) qua nhiều bộ test như khi quên <code>delete</code> trong C++!',
      cpp: `#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node *left = nullptr, *right = nullptr;
    Node(int v) : val(v) {}
};

// Kiểm tra tất cả nút lá có cùng mức không (BFS)
bool sameLeafLevel(Node* root) {
    if (!root) return true;
    queue<pair<Node*, int>> q;
    q.push({root, 0});
    int targetLevel = -1;
    while (!q.empty()) {
        auto [u, lv] = q.front(); q.pop();
        if (!u->left && !u->right) {
            if (targetLevel == -1) targetLevel = lv;
            else if (lv != targetLevel) return false;
        }
        if (u->left) q.push({u->left, lv + 1});
        if (u->right) q.push({u->right, lv + 1});
    }
    return true;
}

// Duyệt theo mức (Level-order)
void levelOrder(Node* root) {
    if (!root) return;
    queue<Node*> q;
    q.push(root);
    while (!q.empty()) {
        Node* u = q.front(); q.pop();
        cout << u->val << ' ';
        if (u->left) q.push(u->left);
        if (u->right) q.push(u->right);
    }
    cout << '\\n';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int T; cin >> T;
    while (T--) {
        int n; cin >> n;
        unordered_map<int, Node*> mp;
        Node* root = nullptr;
        for (int i = 0; i < n; i++) {
            int u, v; char dir;
            cin >> u >> v >> dir;
            if (!mp.count(u)) {
                mp[u] = new Node(u);
                if (!root) root = mp[u];
            }
            if (!mp.count(v)) mp[v] = new Node(v);
            if (dir == 'L') mp[u]->left = mp[v];
            else mp[u]->right = mp[v];
        }
        levelOrder(root);
        // cout << (sameLeafLevel(root) ? 1 : 0) << '\\n';
    }
}`,
      python: `import sys
from collections import deque

class Node:
    __slots__ = ('val', 'left', 'right')
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None

def same_leaf_level(root):
    if not root:
        return True
    q = deque([(root, 0)])
    target = -1
    while q:
        u, lv = q.popleft()
        if not u.left and not u.right:
            if target == -1:
                target = lv
            elif lv != target:
                return False
        if u.left: q.append((u.left, lv + 1))
        if u.right: q.append((u.right, lv + 1))
    return True

def level_order(root):
    if not root: return []
    q = deque([root])
    res = []
    while q:
        u = q.popleft()
        res.append(str(u.val))
        if u.left: q.append(u.left)
        if u.right: q.append(u.right)
    return res

def solve():
    data = sys.stdin.read().split()
    if not data: return
    idx = 0
    T = int(data[idx]); idx += 1
    out = []

    for _ in range(T):
        n = int(data[idx]); idx += 1
        nodes = {}
        root = None
        for _ in range(n):
            u = int(data[idx]); v = int(data[idx + 1]); d = data[idx + 2]
            idx += 3
            if u not in nodes:
                nodes[u] = Node(u)
                if root is None:
                    root = nodes[u]
            if v not in nodes:
                nodes[v] = Node(v)
            if d == 'L':
                nodes[u].left = nodes[v]
            else:
                nodes[u].right = nodes[v]

        out.append(' '.join(level_order(root)))
        # out.append('1' if same_leaf_level(root) else '0')

    sys.stdout.write('\\n'.join(out))

if __name__ == '__main__':
    solve()`,
      pitfalls: [
        '<strong>Nếu đề cho cạnh không bắt đầu từ gốc:</strong> Lưu thêm tập <code>children</code> chứa tất cả các <code>v</code>; gốc thực sự là nút duy nhất trong <code>mp</code> không nằm trong tập <code>children</code>!',
        '<strong>Mẹo Duyệt xoắn ốc (Spiral Order):</strong> Dùng BFS theo từng tầng (lấy <code>sz = q.size()</code>), nếu tầng lẻ thì đảo ngược mảng tầng đó trước khi in!'
      ]
    },
    {
      id: 'p5-bst-ops',
      title: 'Bài 5.2 (Cây tìm kiếm BST): Chèn, Xóa nút (3 trường hợp) & Duyệt Postorder / Độ sâu',
      recommended: 'both',
      recommendText: 'Cả 2 đều rõ ràng (nhớ setrecursionlimit ở Python)',
      complexity: 'O(h) mỗi thao tác · O(N log N) trung bình',
      meaning:
        'Cho mảng A gồm N số nguyên. Lần lượt chèn các phần tử vào Cây nhị phân tìm kiếm (BST), hỗ trợ xóa một giá trị <code>x</code> (đủ 3 trường hợp), và in ra phép duyệt Postorder (LRN) hoặc tìm chiều cao / đếm nút lá của BST.',
      howItWorks: [
        '<strong>Chèn (Insert):</strong> Nếu <code>root == null</code> tạo nút mới. Nếu <code>val < root.val</code> gán <code>root.left = insert(root.left, val)</code>; ngược lại đi sang <code>right</code>.',
        '<strong>Xóa (Delete):</strong> Tìm đến nút có giá trị <code>key</code>. Nếu có 0 hoặc 1 con, trả về con còn lại. Nếu có <strong>2 con</strong>: tìm nút nhỏ nhất <code>succ</code> ở cây con phải (đi mãi sang trái), chép <code>root.val = succ.val</code>, rồi gọi đệ quy xóa <code>succ.val</code> ở cây con phải!',
        '<strong>Chiều cao & Đếm lá:</strong> Chiều cao <code>height(u) = 1 + max(height(left), height(right))</code> (nút rỗng có chiều cao 0, hoặc -1 nếu tính theo số cạnh — đọc kỹ đề!).'
      ],
      langNote:
        'Cảnh báo Python: Nếu mảng đầu vào đã được sắp xếp tăng dần (1, 2, 3, ..., 10000), BST sẽ bị lệch thành 1 đường thẳng sâu 10000 ⇒ BẮT BUỘC có <code>sys.setrecursionlimit(10**6)</code>!',
      cpp: `#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node *left = nullptr, *right = nullptr;
    Node(int v) : val(v) {}
};

Node* insertBST(Node* root, int val) {
    if (!root) return new Node(val);
    if (val < root->val) root->left = insertBST(root->left, val);
    else if (val > root->val) root->right = insertBST(root->right, val);
    return root;
}

Node* deleteBST(Node* root, int key) {
    if (!root) return nullptr;
    if (key < root->val) {
        root->left = deleteBST(root->left, key);
    } else if (key > root->val) {
        root->right = deleteBST(root->right, key);
    } else {
        // Trường hợp 1 & 2: 0 hoặc 1 con
        if (!root->left) { Node* r = root->right; delete root; return r; }
        if (!root->right) { Node* l = root->left; delete root; return l; }
        // Trường hợp 3: có đủ 2 con -> lấy nút nhỏ nhất bên phải
        Node* succ = root->right;
        while (succ->left) succ = succ->left;
        root->val = succ->val;
        root->right = deleteBST(root->right, succ->val);
    }
    return root;
}

void postorder(Node* root) {
    if (!root) return;
    postorder(root->left);
    postorder(root->right);
    cout << root->val << ' ';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int T; cin >> T;
    while (T--) {
        int n; cin >> n;
        Node* root = nullptr;
        for (int i = 0; i < n; i++) {
            int x; cin >> x;
            root = insertBST(root, x);
        }
        postorder(root);
        cout << '\\n';
    }
}`,
      python: `import sys
sys.setrecursionlimit(10**6)

class Node:
    __slots__ = ('val', 'left', 'right')
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None

def insert_bst(root, val):
    if root is None:
        return Node(val)
    if val < root.val:
        root.left = insert_bst(root.left, val)
    elif val > root.val:
        root.right = insert_bst(root.right, val)
    return root

def delete_bst(root, key):
    if root is None:
        return None
    if key < root.val:
        root.left = delete_bst(root.left, key)
    elif key > root.val:
        root.right = delete_bst(root.right, key)
    else:
        if root.left is None:
            return root.right
        if root.right is None:
            return root.left
        # Tìm nút nhỏ nhất ở cây con phải (Inorder Successor)
        succ = root.right
        while succ.left:
            succ = succ.left
        root.val = succ.val
        root.right = delete_bst(root.right, succ.val)
    return root

def postorder(root, out_list):
    if not root: return
    postorder(root.left, out_list)
    postorder(root.right, out_list)
    out_list.append(str(root.val))

def solve():
    data = sys.stdin.read().split()
    if not data: return
    idx = 0
    T = int(data[idx]); idx += 1
    out = []
    for _ in range(T):
        n = int(data[idx]); idx += 1
        root = None
        for i in range(n):
            root = insert_bst(root, int(data[idx + i]))
        idx += n
        res = []
        postorder(root, res)
        out.append(' '.join(res))
    sys.stdout.write('\\n'.join(out))

if __name__ == '__main__':
    solve()`,
      pitfalls: [
        '<strong>Bài cực hay ra — "Xây dựng cây tìm kiếm cân bằng từ mảng bất kỳ" (Không cần xoay AVL):</strong> Chỉ cần <strong>Sort mảng tăng dần</strong>, sau đó chọn phần tử giữa <code>mid = (l + r) / 2</code> làm gốc, đệ quy tạo cây con trái từ <code>[l, mid - 1]</code> và cây con phải từ <code>[mid + 1, r]</code>! Chỉ 6 dòng code là có ngay cây BST cân bằng hoàn hảo!',
        '<strong>Định nghĩa độ sâu / chiều cao:</strong> Đề PTIT đôi khi tính độ sâu gốc là <code>0</code> (tính theo số cạnh), đôi khi là <code>1</code> (tính theo số nút). Hãy nhìn <strong>Test ví dụ</strong> của đề để chắc chắn 100%!'
      ]
    },
    {
      id: 'p5-avl-tree',
      title: 'Bài 5.3 (Cây tìm kiếm cân bằng AVL): Cài đặt chuẩn Chèn nút & 4 phép xoay LL, RR, LR, RL',
      recommended: 'cpp',
      recommendText: '⚡ Khuyên dùng C++ khi N lớn (Python vẫn rất dễ đọc)',
      complexity: 'O(log N) mỗi phép chèn · O(N log N) dựng cây',
      meaning:
        'Cài đặt hoàn chỉnh Cây nhị phân tìm kiếm cân bằng AVL: chèn từng phần tử và tự động cân bằng lại bằng 2 hàm cơ sở <code>rotateRight</code>, <code>rotateLeft</code> để xử lý đủ 4 trường hợp LL, RR, LR, RL.',
      howItWorks: [
        'Mỗi nút lưu thêm thuộc tính <code>height</code> (mặc định là 1 cho nút lá, nút rỗng có chiều cao 0).',
        '<strong>Hàm xoay phải <code>rotateRight(y)</code>:</strong> Đưa con trái <code>x = y.left</code> lên làm gốc mới; chuyển con phải cũ của <code>x</code> (<code>T2 = x.right</code>) thành con trái mới của <code>y</code>; cập nhật lại chiều cao của <code>y</code> trước rồi mới cập nhật <code>x</code>!',
        '<strong>Hàm xoay trái <code>rotateLeft(x)</code>:</strong> Đối xứng hoàn toàn với xoay phải.',
        '<strong>Trong hàm <code>insertAVL</code>:</strong> Sau khi chèn đệ quy như BST bình thường → cập nhật <code>height</code> → tính <code>bf = getHeight(left) - getHeight(right)</code> → kiểm tra 4 điều kiện LL, RR, LR, RL để xoay và trả về gốc mới.'
      ],
      langNote:
        'Chú ý thứ tự cập nhật chiều cao sau khi xoay: LUÔN cập nhật chiều cao của <strong>nút bị đẩy xuống dưới</strong> trước, rồi mới cập nhật <strong>nút được đẩy lên làm gốc mới</strong>. Nhầm thứ tự này sẽ làm sai <code>BF</code> toàn bộ cây!',
      cpp: `#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val, h;
    Node *left, *right;
    Node(int v) : val(v), h(1), left(nullptr), right(nullptr) {}
};

int getH(Node* n) { return n ? n->h : 0; }
int getBF(Node* n) { return n ? getH(n->left) - getH(n->right) : 0; }
void updateH(Node* n) { n->h = 1 + max(getH(n->left), getH(n->right)); }

Node* rotateRight(Node* y) {
    Node* x = y->left;
    Node* T2 = x->right;
    x->right = y;
    y->left = T2;
    updateH(y); // Cập nhật nút dưới trước!
    updateH(x); // Rồi mới cập nhật gốc mới!
    return x;
}

Node* rotateLeft(Node* x) {
    Node* y = x->right;
    Node* T2 = y->left;
    y->left = x;
    x->right = T2;
    updateH(x);
    updateH(y);
    return y;
}

Node* insertAVL(Node* node, int val) {
    if (!node) return new Node(val);
    if (val < node->val) node->left = insertAVL(node->left, val);
    else if (val > node->val) node->right = insertAVL(node->right, val);
    else return node; // Không chèn giá trị trùng

    updateH(node);
    int bf = getBF(node);

    // 1. Lệch Trái-Trái (LL)
    if (bf > 1 && val < node->left->val)
        return rotateRight(node);
    // 2. Lệch Phải-Phải (RR)
    if (bf < -1 && val > node->right->val)
        return rotateLeft(node);
    // 3. Lệch Trái-Phải (LR)
    if (bf > 1 && val > node->left->val) {
        node->left = rotateLeft(node->left);
        return rotateRight(node);
    }
    // 4. Lệch Phải-Trái (RL)
    if (bf < -1 && val < node->right->val) {
        node->right = rotateRight(node->right);
        return rotateLeft(node);
    }
    return node;
}

void preorder(Node* root) {
    if (!root) return;
    cout << root->val << ' ';
    preorder(root->left);
    preorder(root->right);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int T; cin >> T;
    while (T--) {
        int n; cin >> n;
        Node* root = nullptr;
        for (int i = 0; i < n; i++) {
            int x; cin >> x;
            root = insertAVL(root, x);
        }
        preorder(root);
        cout << '\\n';
    }
}`,
      python: `import sys
sys.setrecursionlimit(10**6)

class Node:
    __slots__ = ('val', 'h', 'left', 'right')
    def __init__(self, val):
        self.val = val
        self.h = 1
        self.left = None
        self.right = None

def get_h(n):
    return n.h if n else 0

def get_bf(n):
    return get_h(n.left) - get_h(n.right) if n else 0

def update_h(n):
    n.h = 1 + max(get_h(n.left), get_h(n.right))

def rotate_right(y):
    x = y.left
    T2 = x.right
    x.right = y
    y.left = T2
    update_h(y) # Cập nhật y trước
    update_h(x) # Cập nhật x sau
    return x

def rotate_left(x):
    y = x.right
    T2 = y.left
    y.left = x
    x.right = T2
    update_h(x)
    update_h(y)
    return y

def insert_avl(node, val):
    if not node:
        return Node(val)
    if val < node.val:
        node.left = insert_avl(node.left, val)
    elif val > node.val:
        node.right = insert_avl(node.right, val)
    else:
        return node

    update_h(node)
    bf = get_bf(node)

    # 1. LL
    if bf > 1 and val < node.left.val:
        return rotate_right(node)
    # 2. RR
    if bf < -1 and val > node.right.val:
        return rotate_left(node)
    # 3. LR
    if bf > 1 and val > node.left.val:
        node.left = rotate_left(node.left)
        return rotate_right(node)
    # 4. RL
    if bf < -1 and val < node.right.val:
        node.right = rotate_right(node.right)
        return rotate_left(node)
    return node

def preorder(root, res):
    if not root: return
    res.append(str(root.val))
    preorder(root.left, res)
    preorder(root.right, res)

def solve():
    data = sys.stdin.read().split()
    if not data: return
    idx = 0
    T = int(data[idx]); idx += 1
    out = []
    for _ in range(T):
        n = int(data[idx]); idx += 1
        root = None
        for i in range(n):
            root = insert_avl(root, int(data[idx + i]))
        idx += n
        res = []
        preorder(root, res)
        out.append(' '.join(res))
    sys.stdout.write('\\n'.join(out))

if __name__ == '__main__':
    solve()`,
      pitfalls: [
        '<strong>Phân biệt 2 kiểu đề "Cây tìm kiếm cân bằng":</strong><br/>• Kiểu A: "Cho mảng A, hãy xây dựng cây tìm kiếm cân bằng (chọn phần tử giữa sau khi sort)".<br/>• Kiểu B: "Lần lượt chèn các phần tử vào cây AVL và in phép duyệt Preorder".<br/>Hai kiểu này có thể cho ra 2 cấu trúc cây khác nhau (khác thứ tự Preorder) — hãy đối chiếu ngay với <strong>Ví dụ mẫu (Sample Output)</strong> của đề để biết đề đang dùng kiểu A hay kiểu B!',
        'Khi cài AVL, luôn kiểm tra kỹ điều kiện nút rỗng <code>getH(nullptr) == 0</code> để không bị Segmentation Fault / AttributeError.'
      ]
    }
  ]
});
