import PersonalInfo from "./components/PersonalInfo";

function App() {
  return (
    <div style={{ padding: "40px" }}>
      <PersonalInfo
        name="Thùy Chi"
        age={20}
        job="Sinh viên ngành Du lịch"
        hobby="Nghe nhạc, du lịch, chụp ảnh"
      />
    </div>
  );
}

export default App;

