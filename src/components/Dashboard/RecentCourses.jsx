import React from 'react';
import { useSelector } from 'react-redux';
import { Calendar, User } from 'lucide-react';

const RecentCourses = () => {
  const { courses } = useSelector(state => state.dashboard);

  return (
    <div style={{ background: 'white', padding: '24px', borderRadius: '16px', border: '1px solid #e5e7eb' }}>
      <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', marginBottom: '20px' }}>
        Recent Course
      </h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {courses.map((course) => (
          <div
            key={course.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              padding: '16px',
              border: '1px solid #e5e7eb',
              borderRadius: '12px'
            }}
          >
            <div style={{
              width: '48px',
              height: '48px',
              background: 'linear-gradient(135deg, #15BE6A, #055e31)',
              color: 'white',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '18px'
            }}>
              D
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '14px', fontWeight: '500', color: '#1f2937', marginBottom: '8px' }}>
                {course.name}
              </h3>
              <div style={{ display: 'flex', gap: '16px', marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#6b7280' }}>
                  <User size={14} />
                  <span>{course.instructor}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#6b7280' }}>
                  <Calendar size={14} />
                  <span>{course.date}</span>
                </div>
              </div>
              <span style={{
                display: 'inline-block',
                padding: '4px 12px',
                background: '#f3f4f6',
                color: '#374151',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: '500'
              }}>
                {course.type}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentCourses;