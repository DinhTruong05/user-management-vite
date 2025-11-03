// Import các thư viện cần thiết
import React, { useEffect, useState } from "react";
import axios from "axios"; // Thư viện để gọi API
import { useNavigate } from "react-router-dom"; // Hook để điều hướng giữa các trang
import "./Users.css"; // Import CSS riêng cho component này

// Component Users - Trang chủ hiển thị danh sách người dùng
export default function Users() {
    // State để lưu danh sách users
    const [users, setUsers] = useState([]);

    // Hook để điều hướng giữa các trang
    const navigate = useNavigate();

    // useEffect chạy khi component mount để lấy dữ liệu
    useEffect(() => {
        // Gọi API để lấy danh sách users
        axios
            .get("http://localhost:3001/users")
            .then((res) => setUsers(res.data)) // Cập nhật state với dữ liệu từ API
            .catch((err) => console.error("Error fetching users:", err)); // Xử lý lỗi nếu có
    }, []); // Dependency array rỗng - chỉ chạy 1 lần khi component mount

    // Render giao diện
    return (
        <div className="users-container">
            <div className="users-card">
                {/* Tiêu đề trang */}
                <h1 className="users-title">📋 Danh sách người dùng</h1>

                {/* Container chứa danh sách users */}
                <div className="users-list">
                    {/* Kiểm tra xem có users không */}
                    {users.length > 0 ? (
                        // Nếu có users, hiển thị danh sách
                        users.map((user) => (
                            <div
                                key={user.id} // Key duy nhất cho mỗi item
                                className="users-item"
                                onClick={() => navigate(`/user/${user.id}`)} // Click để chuyển đến trang chi tiết
                            >
                                {/* Thông tin user */}
                                <div className="users-item-info">
                                    <div className="users-item-name">👤 {user.name}</div>
                                    <div className="users-item-birthday">
                                        {/* Format ngày sinh theo định dạng Việt Nam */}
                                        Sinh nhật: {new Date(user.birthday).toLocaleDateString("vi-VN")}
                                    </div>
                                </div>

                                {/* Nút action */}
                                <div className="users-item-action">
                                    Xem chi tiết →
                                </div>
                            </div>
                        ))
                    ) : (
                        // Nếu không có users, hiển thị thông báo
                        <div className="users-empty">
                            Chưa có người dùng nào 🤷‍♂️
                        </div>
                    )}
                </div>

                {/* Nút thêm người dùng mới */}
                <button
                    onClick={() => navigate("/user/add")} // Click để chuyển đến trang thêm mới
                    className="users-create-btn"
                >
                    ➕ Thêm người dùng mới
                </button>
            </div>
        </div>
    );
}