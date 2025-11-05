
import React from 'react';
import { AcademicCapIcon, HeartIcon, ShieldCheckIcon, CogIcon } from './components/icons/Icons';

export const aiFeatures = [
  {
    title: 'Hỗ trợ học tập cá nhân hóa',
    icon: <AcademicCapIcon />,
    actions: [
        { label: 'Xem báo cáo tiến độ' },
        { label: 'Nhận gợi ý học tập' }
    ],
    subFeatures: [
      {
        title: 'Theo dõi tiến độ học tập',
        description: 'AI phân tích dữ liệu từ Portal trường (điểm số, bài tập nộp, lịch sử học) để hiển thị báo cáo tiến độ thời gian thực. Ví dụ: Hệ thống gửi thông báo "Bạn đã hoàn thành 70% chương trình học kỳ này".'
      },
      {
        title: 'Gợi ý lộ trình học tập',
        description: 'Dựa trên machine learning (như thuật toán recommendation systems), AI đề xuất môn học, tài liệu hoặc khóa học bổ sung phù hợp với mức độ kỹ năng và mục tiêu của sinh viên. Ví dụ: Nếu sinh viên yếu môn toán, gợi ý video hướng dẫn cá nhân hóa.'
      },
      {
        title: 'Dự báo rủi ro học vụ',
        description: 'AI sử dụng mô hình dự đoán (predictive analytics) để cảnh báo sớm các rủi ro như "Nguy cơ trượt môn X cao 40% nếu không cải thiện", dựa trên dữ liệu lịch sử và hành vi học tập.'
      }
    ]
  },
  {
    title: 'Hỗ trợ cảm xúc và sức khỏe tinh thần',
    icon: <HeartIcon />,
    actions: [
        { label: 'Chat với AI tư vấn' }
    ],
    subFeatures: [
      {
        title: 'Phát hiện & hỗ trợ cảm xúc',
        description: 'Chatbot AI (dựa trên NLP từ API như Claude hoặc Gemini) phân tích tin nhắn hoặc dữ liệu tương tác để nhận diện dấu hiệu stress (ví dụ: tần suất truy cập muộn đêm). Hệ thống cung cấp lời khuyên như "Bạn có vẻ mệt mỏi, hãy thử nghỉ ngơi hoặc liên hệ tư vấn viên".'
      },
      {
        title: 'Hỗ trợ tư vấn 24/7',
        description: 'Chatbot trả lời câu hỏi cảm xúc, gợi ý kỹ thuật thư giãn hoặc kết nối với dịch vụ hỗ trợ chuyên nghiệp của trường, giúp giảm rủi ro bỏ học do vấn đề tâm lý.'
      }
    ]
  },
  {
    title: 'Tự động hóa thủ tục hành chính',
    icon: <CogIcon />,
    actions: [
        { label: 'Chat với AI hành chính' },
        { label: 'Tra cứu thông tin' }
    ],
    subFeatures: [
      {
        title: 'Đăng ký học phần & quản lý lịch học',
        description: 'Sinh viên sử dụng chatbot để đăng ký môn học tự động, kiểm tra lịch trống, và nhận xác nhận ngay lập tức, giảm tải cho TTCSNH.'
      },
      {
        title: 'Xác nhận giấy tờ & tra cứu thông tin',
        description: 'AI xử lý yêu cầu như xin giấy xác nhận sinh viên, tra cứu học phí hoặc điểm rèn luyện. Hệ thống tự động tạo và gửi tài liệu kỹ thuật số, với Blockchain xác thực chữ ký điện tử để tránh gian lận.'
      },
      {
        title: 'Quản lý điểm danh & chứng chỉ',
        description: 'Blockchain lưu trữ dữ liệu điểm danh (qua QR code hoặc app check-in) dưới dạng bất biến, giúp sinh viên dễ dàng tra cứu và chia sẻ chứng chỉ số mà không cần giấy tờ vật lý.'
      }
    ]
  },
  {
    title: 'Đảm bảo minh bạch & bảo mật dữ liệu',
    icon: <ShieldCheckIcon />,
    subFeatures: [
      {
        title: 'Xác thực hồ sơ học tập',
        description: 'Blockchain tạo "khối" dữ liệu bất biến cho chứng chỉ, điểm số và lịch sử học, ngăn chặn sửa chữa hoặc giả mạo. Sinh viên có thể chia sẻ hồ sơ an toàn với nhà tuyển dụng mà không lộ thông tin nhạy cảm (sử dụng zero-knowledge proof).'
      },
      {
        title: 'Tích hợp bảo mật với AI',
        description: 'Dữ liệu từ Blockchain cung cấp nguồn đáng tin cậy cho AI phân tích, đảm bảo dự báo chính xác và tuân thủ Luật An ninh Mạng Việt Nam. Hệ thống ghi log mọi tương tác để kiểm tra nếu cần.'
      }
    ]
  }
];
