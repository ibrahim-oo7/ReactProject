import { useSelector } from "react-redux";

export default function ProgressChart(){
    const {progress}=useSelector(state=>state.dashboard);

    const colors=['#3b82f6','#6df63b','#f6923b','#ddcc11'];

    return(
        <div className="Progress-card">
            <h2>My Progress</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {progress.map((course, index) => (
          <div key={index} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '14px', color: '#374151' }}>{course.name}</span>
              <span style={{ fontSize: '14px', fontWeight: '500', color: '#15BE6A' }}>{course.progress}%</span>
            </div>
            <div style={{ height: '8px', background: '#f3f4f6', borderRadius: '4px', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${course.progress}%`,
                  height: '100%',
                  borderRadius: '4px',
                  backgroundColor: colors[index]
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
        </div>
    )
}