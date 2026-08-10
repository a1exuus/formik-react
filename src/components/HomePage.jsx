import { useNavigate } from "react-router-dom"

function HomePage() {
    const navigate = useNavigate()

    function handleLogout() {
        navigate('/')
    }

    return (
        <div className="Form">
            <h1 className="Form-Welcome">Home Page</h1>
            <button className="Form-Btn" onClick={handleLogout}>Logout</button>
        </div>
    )
}

export default HomePage