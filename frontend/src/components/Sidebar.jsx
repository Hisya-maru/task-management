import "./Sidebar.css";

export default function Sidebar() {
    return (
        <aside className="sidebar">

            <h2>Task Manager</h2>

            <div className="sidebar-section">
                <h3>個人タスク</h3>
            </div>

            <div className="sidebar-section">
                <h3>チーム</h3>

                <ul>
                    <li>開発チーム</li>
                    <li>営業チーム</li>
                </ul>
            </div>

            <button>
                + チーム作成
            </button>

            <button>
                ログアウト
            </button>
        </aside>
    );
}