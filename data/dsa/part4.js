window.DSA_SECTIONS = window.DSA_SECTIONS || [];

window.DSA_SECTIONS.push({
  id: 'part4',
  navNum: '4',
  navTitle: 'Đồ thị (Không & Có trọng số)',
  navSub: 'DFS/BFS, Chu trình, Dijkstra, Kruskal',
  badge: 'Phần 4 / 5 · Đề thi INT1306',
  title: 'Phần 4: Cấu trúc dữ liệu Đồ thị (Không trọng số hoặc Có trọng số)',
  description:
    'Câu 4 trong đề thi gần như chắc chắn rơi vào 1 trong 4 bài kinh điển: (1) DFS/BFS tìm đường đi & đếm thành phần liên thông, (2) Kiểm tra chu trình (vô hướng/có hướng), (3) Đường đi ngắn nhất có trọng số (Dijkstra / Floyd), hoặc (4) Cây khung nhỏ nhất (Kruskal + DSU).',
  chips: ['Danh sách kề', 'DFS / BFS & Truy vết', 'Chu trình (3 màu / Kahn / DSU)', 'Dijkstra (Min-Heap)', 'Kruskal + DSU (MST)'],
  theoryBlocks: [
    {
      title: '1. Biểu diễn Đồ thị — Tại sao luôn dùng Danh sách kề (Adjacency List)?',
      tag: 'Bộ nhớ O(V + E) · Chuẩn thi cử',
      html: `
        <p><strong>So sánh nhanh:</strong> Nếu dùng <em>Ma trận kề</em> <code>a[V][V]</code>, khi <code>V = 10⁵</code> sẽ tốn 10<sup>10</sup> ô nhớ (MLE ngay!). Dùng <strong>Danh sách kề</strong> <code>adj[u]</code> chỉ lưu đúng những đỉnh nối trực tiếp với <code>u</code> ⇒ tổng bộ nhớ chỉ <strong>O(V + E)</strong> và duyệt toàn bộ đồ thị chỉ mất <strong>O(V + E)</strong>.</p>
        <ul>
          <li><strong>Đồ thị Vô hướng:</strong> Đọc cạnh <code>(u, v)</code> thì thêm <strong>2 chiều</strong>: <code>adj[u].push(v)</code> và <code>adj[v].push(u)</code>.</li>
          <li><strong>Đồ thị Có hướng:</strong> Đọc cung <code>u → v</code> chỉ thêm <strong>1 chiều</strong>: <code>adj[u].push(v)</code>.</li>
          <li><strong>Đồ thị Có trọng số:</strong> Lưu cặp <code>(v, w)</code> thay vì chỉ lưu <code>v</code>!</li>
        </ul>
      `,
      visualTitle: '🗺️ Minh họa trực quan: Đồ thị có trọng số 4 đỉnh → Danh sách kề adj[]',
      visualHtml: `
        <svg viewBox="0 0 680 140" width="100%" style="max-width:660px; height:auto; display:block; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <!-- Graph nodes & edges -->
          <line x1="65" y1="35" x2="185" y2="35" stroke="#94a3b8" stroke-width="2.2"/>
          <line x1="65" y1="35" x2="65" y2="110" stroke="#94a3b8" stroke-width="2.2"/>
          <line x1="185" y1="35" x2="185" y2="110" stroke="#94a3b8" stroke-width="2.2"/>
          <line x1="65" y1="110" x2="185" y2="35" stroke="#94a3b8" stroke-width="2.2"/>
          <text x="125" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">w=4</text>
          <text x="45" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">w=2</text>
          <text x="128" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">w=1</text>
          <text x="206" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">w=5</text>

          <circle cx="65" cy="35" r="16" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
          <text x="65" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#1e40af">1</text>
          <circle cx="185" cy="35" r="16" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
          <text x="185" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#1e40af">2</text>
          <circle cx="65" cy="110" r="16" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
          <text x="65" y="115" text-anchor="middle" font-size="13" font-weight="700" fill="#1e40af">3</text>
          <circle cx="185" cy="110" r="16" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
          <text x="185" y="115" text-anchor="middle" font-size="13" font-weight="700" fill="#1e40af">4</text>

          <!-- Arrow -->
          <text x="260" y="77" text-anchor="middle" font-size="18" font-weight="800" fill="#2563eb">⇒</text>

          <!-- Adjacency List visual -->
          <g font-family="JetBrains Mono, monospace" font-size="12" fill="currentColor">
            <text x="305" y="34" font-weight="700">adj[1] → [(2, w=4), (3, w=2)]</text>
            <text x="305" y="62" font-weight="700">adj[2] → [(1, w=4), (3, w=1), (4, w=5)]</text>
            <text x="305" y="90" font-weight="700">adj[3] → [(1, w=2), (2, w=1)]</text>
            <text x="305" y="118" font-weight="700">adj[4] → [(2, w=5)]</text>
          </g>
        </svg>
      `,
      codeCaption: 'Cách khai báo & nhập Danh sách kề cho đồ thị Có trọng số (chỉ mất 5 dòng)',
      cpp: `// Đồ thị vô hướng có trọng số: adj[u] chứa các cặp {đỉnh kề v, trọng số w}
vector<vector<pair<int, int>>> adj(V + 1);
for (int i = 0; i < E; i++) {
    int u, v, w;
    cin >> u >> v >> w;
    adj[u].push_back({v, w});
    adj[v].push_back({u, w}); // Bỏ dòng này nếu là đồ thị CÓ HƯỚNG!
}`,
      python: `# Đồ thị vô hướng có trọng số: adj[u] chứa các tuple (đỉnh kề v, trọng số w)
adj = [[] for _ in range(V + 1)]
for _ in range(E):
    u, v, w = map(int, input().split())
    adj[u].append((v, w))
    adj[v].append((u, w))     # Bỏ dòng này nếu là đồ thị CÓ HƯỚNG!`
    },
    {
      title: '2. DFS vs BFS & Kiểm tra chu trình có hướng bằng DFS 3 màu (0 / 1 / 2)',
      tag: 'Đồ thị Không trọng số',
      html: `
        <ul>
          <li><strong>DFS (Depth-First Search — đệ quy / Stack):</strong> Đi sâu hết 1 nhánh rồi mới quay lại. Dùng để: <em>đếm thành phần liên thông</em>, <em>kiểm tra chu trình</em>, <em>duyệt thứ tự từ điển</em>.</li>
          <li><strong>BFS (Breadth-First Search — Queue):</strong> Loang đều từng vòng cách gốc 1, 2, 3... cạnh. Dùng để: <em>tìm đường đi ít cạnh nhất từ s → t</em>.</li>
          <li><strong>Tại sao kiểm tra chu trình đồ thị Có hướng cần 3 màu <code>color[u]</code>?</strong>
            <ul>
              <li><code>0</code> (Trắng): Chưa từng thăm.</li>
              <li><code>1</code> (Xám): <strong>Đang nằm trên đường đi DFS hiện tại</strong> (chưa thoát đệ quy). Nếu đi tới đỉnh kề <code>v</code> có <code>color[v] == 1</code> ⇒ ta vừa quay lại tổ tiên của chính mình ⇒ <strong>CÓ CHU TRÌNH!</strong></li>
              <li><code>2</code> (Đen): Đã duyệt xong hoàn toàn nhánh xuất phát từ <code>u</code> (gặp lại màu 2 KHÔNG phải chu trình!).</li>
            </ul>
          </li>
        </ul>
      `,
      codeCaption: 'Code minh họa DFS 3 màu phát hiện chu trình trên đồ thị Có hướng (so sánh với Kahn BFS ở Bài 4.2)',
      cpp: `// color[u]: 0 = chưa thăm, 1 = đang trong nhánh DFS, 2 = đã xong
bool hasCycleDFS(int u, vector<vector<int>>& adj, vector<int>& color) {
    color[u] = 1;                       // Đánh dấu đang thăm
    for (int v : adj[u]) {
        if (color[v] == 1) return true; // Gặp lại đỉnh đang mở -> CHU TRÌNH!
        if (color[v] == 0 && hasCycleDFS(v, adj, color)) return true;
    }
    color[u] = 2;                       // Thoát khỏi u, đánh dấu đã xong
    return false;
}`,
      python: `# color[u]: 0 = chưa thăm, 1 = đang trong nhánh DFS, 2 = đã xong
def has_cycle_dfs(u, adj, color):
    color[u] = 1                        # Đánh dấu đang mở nhánh u
    for v in adj[u]:
        if color[v] == 1:               # Quay lại đỉnh đang mở -> CHU TRÌNH!
            return True
        if color[v] == 0 and has_cycle_dfs(v, adj, color):
            return True
    color[u] = 2                        # Duyệt xong hoàn toàn đỉnh u
    return False`
    },
    {
      title: '3. Đồ thị Có trọng số — Bản chất Dijkstra (Lazy Deletion) & Floyd-Warshall',
      tag: 'Dijkstra · Floyd · Kruskal',
      html: `
        <ul>
          <li><strong>Bản chất Dijkstra (Tham lam + Min-Heap):</strong> Luôn chọn đỉnh <code>u</code> chưa chốt có khoảng cách <code>dist[u]</code> nhỏ nhất, rồi <em>nới lỏng (relax)</em> mọi cạnh kề: nếu <code>dist[u] + w &lt; dist[v]</code> thì cập nhật <code>dist[v]</code> và đẩy <code>(dist[v], v)</code> vào Heap.</li>
          <li><strong>Tại sao PHẢI có dòng <code>if (d &gt; dist[u]) continue;</code>?</strong> Vì Heap không hỗ trợ sửa trực tiếp giá trị cũ, nên khi tìm thấy đường đi tới đỉnh 2 ngắn hơn (VD từ <code>10</code> giảm xuống <code>3</code>), trong Heap sẽ tồn tại đồng thời 2 bản ghi <code>(3, 2)</code> và <code>(10, 2)</code>. Bản <code>(3, 2)</code> ra trước để xử lý; sau đó khi bản cũ <code>(10, 2)</code> ra tới lượt, ta thấy <code>10 &gt; dist[2]</code> nên <strong>bỏ qua ngay</strong>!</li>
          <li><strong>Floyd-Warshall (mọi cặp đỉnh, V ≤ 400):</strong> Thử dùng từng đỉnh trung gian <code>k</code> từ <code>1..V</code> để rút ngắn đường đi từ <code>i → j</code> qua <code>k</code>. <strong>Chú ý:</strong> Vòng lặp <code>k</code> PHẢI nằm ngoài cùng!</li>
        </ul>
      `,
      codeCaption: 'Floyd-Warshall 5 dòng kinh điển (tìm đường đi ngắn nhất giữa MỌI cặp đỉnh khi V ≤ 400)',
      cpp: `// Khởi tạo: d[i][i] = 0, d[u][v] = min(d[u][v], w), còn lại là INF
for (int k = 1; k <= V; k++)          // BẮT BUỘC: k (đỉnh trung gian) ở NGOÀI CÙNG!
    for (int i = 1; i <= V; i++)
        for (int j = 1; j <= V; j++)
            if (d[i][k] < INF && d[k][j] < INF)
                d[i][j] = min(d[i][j], d[i][k] + d[k][j]);`,
      python: `# Khởi tạo: d[i][i] = 0, d[u][v] = min(d[u][v], w), còn lại là INF
for k in range(1, V + 1):             # BẮT BUỘC: k (đỉnh trung gian) ở NGOÀI CÙNG!
    for i in range(1, V + 1):
        for j in range(1, V + 1):
            if d[i][k] + d[k][j] < d[i][j]:
                d[i][j] = d[i][k] + d[k][j]`
    }
  ],
  problems: [
    {
      id: 'p4-bfs-path',
      title: 'Bài 4.1 (Không trọng số): BFS Tìm đường đi ngắn nhất & Truy vết đường đi',
      recommended: 'both',
      recommendText: 'Cả 2 đều tốt (C++ ưu tiên nếu V, E ≥ 10⁵)',
      complexity: 'O(V + E)',
      meaning:
        'Cho đồ thị V đỉnh, E cạnh (vô hướng hoặc có hướng). Tìm đường đi có số cạnh ít nhất từ đỉnh <code>s</code> tới đỉnh <code>t</code> và in ra các đỉnh trên đường đi đó (in -1 nếu không có đường đi).',
      howItWorks: [
        'Khởi tạo mảng <code>parent[1..V] = -1</code> và <code>visited[1..V] = false</code>.',
        'Đẩy <code>s</code> vào Queue, đánh dấu <code>visited[s] = true</code>.',
        'Mỗi khi lấy <code>u</code> ra khỏi Queue, duyệt mọi đỉnh kề <code>v</code> của <code>u</code>. Nếu <code>!visited[v]</code>: đánh dấu <code>visited[v] = true</code>, ghi nhớ <code>parent[v] = u</code>, và đẩy <code>v</code> vào Queue.',
        '<strong>Truy vết:</strong> Nếu <code>!visited[t]</code> thì in <code>-1</code>. Ngược lại, đi ngược từ <code>cur = t</code> về <code>s</code> theo <code>cur = parent[cur]</code>, lưu vào mảng rồi đảo ngược để in!'
      ],
      langNote:
        'Mẹo hay dính WA ở đề PTIT: Đề có thể yêu cầu in đường đi theo <em>thứ tự từ điển nhỏ nhất</em> khi duyệt DFS/BFS — hãy <strong>sort tăng dần</strong> từng danh sách kề <code>adj[u]</code> trước khi duyệt!',
      cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int T; cin >> T;
    while (T--) {
        int V, E, s, t;
        cin >> V >> E >> s >> t;
        vector<vector<int>> adj(V + 1);
        for (int i = 0; i < E; i++) {
            int u, v; cin >> u >> v;
            adj[u].push_back(v);
            adj[v].push_back(u); // Bỏ dòng này nếu đồ thị CÓ HƯỚNG
        }
        // Sort danh sách kề để duyệt theo thứ tự đỉnh tăng dần
        for (int i = 1; i <= V; i++) sort(adj[i].begin(), adj[i].end());

        vector<bool> vis(V + 1, false);
        vector<int> parent(V + 1, -1);
        queue<int> q;
        q.push(s);
        vis[s] = true;

        while (!q.empty()) {
            int u = q.front(); q.pop();
            if (u == t) break;
            for (int v : adj[u]) {
                if (!vis[v]) {
                    vis[v] = true;
                    parent[v] = u;
                    q.push(v);
                }
            }
        }

        if (!vis[t]) {
            cout << -1 << '\\n';
        } else {
            vector<int> path;
            for (int cur = t; cur != -1; cur = parent[cur]) path.push_back(cur);
            reverse(path.begin(), path.end());
            for (int i = 0; i < (int)path.size(); i++)
                cout << path[i] << (i + 1 < (int)path.size() ? ' ' : '\\n');
        }
    }
}`,
      python: `import sys
from collections import deque

def solve():
    data = sys.stdin.read().split()
    if not data: return
    idx = 0
    T = int(data[idx]); idx += 1
    out = []

    for _ in range(T):
        V = int(data[idx]); E = int(data[idx + 1])
        s = int(data[idx + 2]); t = int(data[idx + 3])
        idx += 4

        adj = [[] for _ in range(V + 1)]
        for _ in range(E):
            u = int(data[idx]); v = int(data[idx + 1]); idx += 2
            adj[u].append(v)
            adj[v].append(u) # Bỏ dòng này nếu đồ thị CÓ HƯỚNG

        for i in range(1, V + 1):
            adj[i].sort()

        vis = [False] * (V + 1)
        parent = [-1] * (V + 1)
        q = deque([s])
        vis[s] = True

        while q:
            u = q.popleft()
            if u == t:
                break
            for v in adj[u]:
                if not vis[v]:
                    vis[v] = True
                    parent[v] = u
                    q.append(v)

        if not vis[t]:
            out.append('-1')
        else:
            path = []
            cur = t
            while cur != -1:
                path.append(str(cur))
                cur = parent[cur]
            path.reverse()
            out.append(' '.join(path))

    sys.stdout.write('\\n'.join(out))

if __name__ == '__main__':
    solve()`,
      pitfalls: [
        '<strong>Lỗi cực hay gặp:</strong> Quên kiểm tra đề là đồ thị <em>vô hướng</em> hay <em>có hướng</em> (thêm hay bỏ dòng <code>adj[v].push_back(u)</code>).',
        'Nếu bài yêu cầu <strong>Đếm thành phần liên thông</strong>: chỉ cần lặp <code>for u = 1..V</code>, nếu <code>!vis[u]</code> thì <code>cnt++</code> và chạy BFS/DFS từ <code>u</code>.'
      ]
    },
    {
      id: 'p4-cycle-detect',
      title: 'Bài 4.2 (Đồ thị kinh điển): Kiểm tra chu trình trên đồ thị Có hướng (Kahn BFS / 3 màu)',
      recommended: 'both',
      recommendText: 'Kahn BFS (không đệ quy) -> An toàn tuyệt đối cả C++ & Python',
      complexity: 'O(V + E)',
      meaning:
        'Kiểm tra xem đồ thị có hướng V đỉnh, E cạnh có tồn tại chu trình hay không (in YES / NO). Đây là bài rất hay ra vì học sinh thường nhầm dùng thuật toán kiểm tra chu trình đồ thị vô hướng áp sang có hướng (dẫn đến WA!).',
      howItWorks: [
        '<strong>Tại sao nên dùng thuật toán Kahn (Topological Sort bằng BFS)?</strong> Vì nó <em>không dùng đệ quy</em> (không bao giờ tràn stack trong Python), code cực ngắn và cho luôn cả Thứ tự Topo nếu cần!',
        '<strong>Bước 1:</strong> Tính bán bậc vào <code>inDeg[v]</code> của mỗi đỉnh <code>v</code>.',
        '<strong>Bước 2:</strong> Đẩy tất cả các đỉnh có <code>inDeg[u] == 0</code> vào Queue.',
        '<strong>Bước 3:</strong> Lần lượt lấy <code>u</code> ra khỏi Queue, tăng biến đếm <code>visitedCount++</code>, rồi giảm <code>inDeg[v]</code> của mọi đỉnh kề <code>v</code> đi 1. Nếu <code>inDeg[v] == 0</code> thì đẩy <code>v</code> vào Queue.',
        '<strong>Kết luận:</strong> Nếu <code>visitedCount == V</code> thì đồ thị là DAG (KHÔNG có chu trình). Nếu <code>visitedCount < V</code> thì chắc chắn <strong>CÓ chu trình</strong> (vì các đỉnh trong chu trình không bao giờ có bậc vào bằng 0)!'
      ],
      langNote:
        'Dùng Kahn BFS giúp bạn miễn nhiễm hoàn toàn với <code>RecursionError</code> trong Python kể cả khi đồ thị là 1 dây xích dài 10⁵ đỉnh!',
      cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int T; cin >> T;
    while (T--) {
        int V, E; cin >> V >> E;
        vector<vector<int>> adj(V + 1);
        vector<int> inDeg(V + 1, 0);
        for (int i = 0; i < E; i++) {
            int u, v; cin >> u >> v;
            adj[u].push_back(v);
            inDeg[v]++;
        }

        queue<int> q;
        for (int i = 1; i <= V; i++)
            if (inDeg[i] == 0) q.push(i);

        int cnt = 0;
        while (!q.empty()) {
            int u = q.front(); q.pop();
            cnt++;
            for (int v : adj[u]) {
                if (--inDeg[v] == 0) q.push(v);
            }
        }
        // Nếu không duyệt hết V đỉnh => tồn tại chu trình!
        cout << (cnt < V ? "YES" : "NO") << '\\n';
    }
}`,
      python: `import sys
from collections import deque

def solve():
    data = sys.stdin.read().split()
    if not data: return
    idx = 0
    T = int(data[idx]); idx += 1
    out = []

    for _ in range(T):
        V = int(data[idx]); E = int(data[idx + 1]); idx += 2
        adj = [[] for _ in range(V + 1)]
        in_deg = [0] * (V + 1)
        for _ in range(E):
            u = int(data[idx]); v = int(data[idx + 1]); idx += 2
            adj[u].append(v)
            in_deg[v] += 1

        q = deque(i for i in range(1, V + 1) if in_deg[i] == 0)
        cnt = 0
        while q:
            u = q.popleft()
            cnt += 1
            for v in adj[u]:
                in_deg[v] -= 1
                if in_deg[v] == 0:
                    q.append(v)

        out.append("YES" if cnt < V else "NO")

    sys.stdout.write('\\n'.join(out))

if __name__ == '__main__':
    solve()`,
      pitfalls: [
        '<strong>Nếu đề hỏi đồ thị VÔ HƯỚNG có chu trình không?</strong> KHÔNG dùng Kahn! Hãy dùng <strong>DSU</strong> (ở Bài 4.4 bên dưới): duyệt từng cạnh <code>(u, v)</code>, nếu <code>find(u) == find(v)</code> thì trả về <code>YES</code> ngay lập tức! Ngắn, nhanh và không lo cạnh song song hay khuyên.'
      ]
    },
    {
      id: 'p4-dijkstra',
      title: 'Bài 4.3 (Có trọng số kinh điển): Thuật toán Dijkstra (Min-Heap)',
      recommended: 'cpp',
      recommendText: '⚡ Khuyên dùng C++ khi E ≥ 10⁵ (Python vẫn tốt với E ≤ 5×10⁴)',
      complexity: 'O((V + E) log V)',
      meaning:
        'Cho đồ thị có trọng số không âm (vô hướng hoặc có hướng) gồm V đỉnh, E cạnh và đỉnh xuất phát S. Tìm độ dài đường đi ngắn nhất từ S đến tất cả các đỉnh 1..V.',
      howItWorks: [
        'Khởi tạo <code>dist[1..V] = INF</code>, <code>dist[S] = 0</code>.',
        'Dùng <strong>Min-Heap</strong> lưu các cặp <code>(khoảng_cách, đỉnh)</code>. Đẩy <code>(0, S)</code> vào heap.',
        'Lặp khi heap còn phần tử: lấy cặp <code>(d, u)</code> nhỏ nhất ra.',
        '<strong>Dòng lệnh sống còn (Lazy Deletion):</strong> <code>if (d > dist[u]) continue;</code> — bỏ qua các bản sao cũ đã bị cập nhật tốt hơn trước đó! Thiếu dòng này sẽ bị TLE trên đồ thị dày.',
        'Với mỗi cạnh kề <code>(v, w)</code> của <code>u</code>: nếu <code>dist[u] + w < dist[v]</code> thì cập nhật <code>dist[v] = dist[u] + w</code> và đẩy <code>(dist[v], v)</code> vào heap.'
      ],
      langNote:
        'Trong Python, <code>heapq</code> so sánh tuple từ trái sang phải nên PHẢI đẩy <code>(dist, u)</code> chứ không phải <code>(u, dist)</code>! Trong C++, nhớ dùng <code>greater&lt;pair&lt;ll,int&gt;&gt;</code> để biến <code>priority_queue</code> thành Min-Heap.',
      cpp: `#include <bits/stdc++.h>
using namespace std;
using ll = long long;
const ll INF = 1e18;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int T; cin >> T;
    while (T--) {
        int V, E, S;
        cin >> V >> E >> S;
        vector<vector<pair<int, ll>>> adj(V + 1);
        for (int i = 0; i < E; i++) {
            int u, v; ll w;
            cin >> u >> v >> w;
            adj[u].push_back({v, w});
            adj[v].push_back({u, w}); // Bỏ nếu đồ thị có hướng
        }

        vector<ll> dist(V + 1, INF);
        priority_queue<pair<ll, int>, vector<pair<ll, int>>, greater<pair<ll, int>>> pq;
        dist[S] = 0;
        pq.push({0, S});

        while (!pq.empty()) {
            auto [d, u] = pq.top(); pq.pop();
            if (d > dist[u]) continue; // QUAN TRỌNG: bỏ qua trạng thái cũ

            for (auto [v, w] : adj[u]) {
                if (dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                    pq.push({dist[v], v});
                }
            }
        }

        for (int i = 1; i <= V; i++) {
            cout << (dist[i] == INF ? -1 : dist[i]) << (i == V ? '\\n' : ' ');
        }
    }
}`,
      python: `import sys, heapq

def solve():
    data = sys.stdin.read().split()
    if not data: return
    idx = 0
    T = int(data[idx]); idx += 1
    INF = 10**18
    out = []

    for _ in range(T):
        V = int(data[idx]); E = int(data[idx + 1]); S = int(data[idx + 2])
        idx += 3
        adj = [[] for _ in range(V + 1)]
        for _ in range(E):
            u = int(data[idx]); v = int(data[idx + 1]); w = int(data[idx + 2])
            idx += 3
            adj[u].append((v, w))
            adj[v].append((u, w)) # Bỏ nếu đồ thị có hướng

        dist = [INF] * (V + 1)
        dist[S] = 0
        pq = [(0, S)] # (khoảng cách, đỉnh)

        while pq:
            d, u = heapq.heappop(pq)
            if d > dist[u]:
                continue
            for v, w in adj[u]:
                nd = d + w
                if nd < dist[v]:
                    dist[v] = nd
                    heapq.heappush(pq, (nd, v))

        out.append(' '.join(str(-1 if dist[i] == INF else dist[i]) for i in range(1, V + 1)))

    sys.stdout.write('\\n'.join(out))

if __name__ == '__main__':
    solve()`,
      pitfalls: [
        '<strong>Trọng số âm:</strong> Dijkstra CHỈ đúng khi mọi cạnh <code>w ≥ 0</code>. Nếu có cạnh âm, dùng Bellman-Ford hoặc Floyd-Warshall.',
        '<strong>Mẹo nhớ Floyd-Warshall (khi đề hỏi Q truy vấn đường đi ngắn nhất giữa 2 đỉnh bất kỳ u, v với V ≤ 400):</strong><br/><code>for k in 1..V: for i in 1..V: for j in 1..V: d[i][j] = min(d[i][j], d[i][k] + d[k][j])</code>. Nhớ <code>d[i][i] = 0</code> và lấy <code>min</code> khi nhập cạnh song song!'
      ]
    },
    {
      id: 'p4-kruskal-dsu',
      title: 'Bài 4.4 (Có trọng số kinh điển): Cây khung nhỏ nhất — Kruskal + DSU',
      recommended: 'both',
      recommendText: 'Cả 2 đều siêu gọn (~30 dòng) & ít bug',
      complexity: 'O(E log E)',
      meaning:
        'Cho đồ thị vô hướng liên thông có trọng số gồm V đỉnh, E cạnh. Tìm tổng trọng số nhỏ nhất của cây khung nối tất cả V đỉnh (gồm đúng V - 1 cạnh không tạo chu trình).',
      howItWorks: [
        '<strong>Bước 1:</strong> Lưu toàn bộ danh sách cạnh <code>(w, u, v)</code> và sắp xếp theo trọng số <code>w</code> tăng dần.',
        '<strong>Bước 2 (DSU — Disjoint Set Union):</strong> Khởi tạo mỗi đỉnh là 1 tập hợp riêng <code>parent[i] = i</code>. Viết 2 hàm cực ngắn: <code>find(u)</code> (có nén đường đi) và <code>unite(u, v)</code> (gộp 2 tập hợp).',
        '<strong>Bước 3:</strong> Duyệt các cạnh từ nhỏ đến lớn. Nếu <code>unite(u, v)</code> thành công (tức <code>u</code> và <code>v</code> chưa cùng thành phần liên thông ⇒ không tạo chu trình), cộng <code>w</code> vào tổng <code>mstWeight</code> và tăng số cạnh đã chọn <code>edgesUsed++</code>.',
        'Khi <code>edgesUsed == V - 1</code> thì dừng sớm!'
      ],
      langNote:
        'Kruskal + DSU là lựa chọn số 1 trong phòng thi 60 phút vì ngắn hơn Prim, không cần danh sách kề, và DSU còn dùng lại được ngay cho bài kiểm tra chu trình đồ thị vô hướng hoặc đếm thành phần liên thông!',
      cpp: `#include <bits/stdc++.h>
using namespace std;
using ll = long long;

struct DSU {
    vector<int> parent, sz;
    DSU(int n) : parent(n + 1), sz(n + 1, 1) {
        iota(parent.begin(), parent.end(), 0);
    }
    int find(int u) {
        return parent[u] == u ? u : parent[u] = find(parent[u]);
    }
    bool unite(int u, int v) {
        u = find(u); v = find(v);
        if (u == v) return false; // Cùng tập -> thêm cạnh này sẽ tạo chu trình
        if (sz[u] < sz[v]) swap(u, v);
        parent[v] = u;
        sz[u] += sz[v];
        return true;
    }
};

struct Edge {
    int u, v;
    ll w;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int T; cin >> T;
    while (T--) {
        int V, E; cin >> V >> E;
        vector<Edge> edges(E);
        for (auto &e : edges) cin >> e.u >> e.v >> e.w;

        sort(edges.begin(), edges.end(), [](const Edge& a, const Edge& b) {
            return a.w < b.w;
        });

        DSU dsu(V);
        ll mst = 0;
        int picked = 0;
        for (const auto &e : edges) {
            if (dsu.unite(e.u, e.v)) {
                mst += e.w;
                if (++picked == V - 1) break;
            }
        }
        cout << mst << '\\n';
    }
}`,
      python: `import sys

class DSU:
    def __init__(self, n):
        self.parent = list(range(n + 1))
        self.sz = [1] * (n + 1)

    def find(self, u):
        while self.parent[u] != u:
            self.parent[u] = self.parent[self.parent[u]] # Path halving (không đệ quy!)
            u = self.parent[u]
        return u

    def unite(self, u, v):
        u, v = self.find(u), self.find(v)
        if u == v:
            return False
        if self.sz[u] < self.sz[v]:
            u, v = v, u
        self.parent[v] = u
        self.sz[u] += self.sz[v]
        return True

def solve():
    data = sys.stdin.read().split()
    if not data: return
    idx = 0
    T = int(data[idx]); idx += 1
    out = []

    for _ in range(T):
        V = int(data[idx]); E = int(data[idx + 1]); idx += 2
        edges = []
        for _ in range(E):
            u = int(data[idx]); v = int(data[idx + 1]); w = int(data[idx + 2])
            idx += 3
            edges.append((w, u, v))

        edges.sort() # Tự động sort theo phần tử đầu tiên (w)
        dsu = DSU(V)
        mst = 0
        picked = 0
        for w, u, v in edges:
            if dsu.unite(u, v):
                mst += w
                picked += 1
                if picked == V - 1:
                    break
        out.append(str(mst))

    sys.stdout.write('\\n'.join(out))

if __name__ == '__main__':
    solve()`,
      pitfalls: [
        'Tổng trọng số cây khung <code>mst</code> phải là <code>long long</code> trong C++.',
        'Nếu đề cho đồ thị có thể <em>không liên thông</em>, kiểm tra <code>picked == V - 1</code>; nếu nhỏ hơn thì không tồn tại cây khung.'
      ]
    }
  ]
});
