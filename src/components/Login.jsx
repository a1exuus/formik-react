import { useNavigate } from "react-router-dom"
import Form from "./form/Form"

function Login() {
    const navigate = useNavigate()

    function handleSubmit() {
        navigate('/home')
    }

    return (
        <Form handleSubmit={handleSubmit} />
    )
}

export default Login