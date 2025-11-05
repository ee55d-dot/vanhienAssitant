
import React from 'react';

const studentInfo = [
    { label: "Họ và tên", value: "Võ Văn Quốc Bảo" },
    { label: "Mã sinh viên", value: "231A290036" },
    { label: "Giới tính", value: "Nam" },
    { label: "Ngày sinh", value: "01/01/2005" },
    { label: "Lớp học", value: "231TMDT1011" },
    { label: "Khoa", value: "Kinh tế - Quản trị" },
    { label: "Email", value: "bao.vvq.231a290036@vanhien.edu.vn" },
];

export const PersonalInfo: React.FC = () => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-6">
                {studentInfo.map(info => (
                    <div key={info.label}>
                        <p className="text-sm text-gray-500">{info.label}</p>
                        <p className="font-semibold text-gray-800">{info.value}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};
