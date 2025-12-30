function PersonalInfo(props) {
    return (
      <div style={{ border: "1px solid #ccc", padding: "16px", width: "300px" }}>
        <h2>Thông tin cá nhân</h2>
        <p><b>Tên:</b> {props.name}</p>
        <p><b>Tuổi:</b> {props.age}</p>
        <p><b>Nghề nghiệp:</b> {props.job}</p>
        <p><b>Sở thích:</b> {props.hobby}</p>
      </div>
    );
  }
  
  export default PersonalInfo;
  
  