import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function App() {

  const navigate = useNavigate()

  const [email, setemail] = useState("")
  const [pass, setpass] = useState("")
  const [emailerror, setemailerror] = useState(false)
  const [loginerror, setloginerror] = useState(false)

  var emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/

  function handleemail(evt) {

    const value = evt.target.value

    setemail(value)

    if (emailRegex.test(value)) {
      setemailerror(false)
    } else {
      setemailerror(true)
    }
  }

  function handlepass(evt) {
    setpass(evt.target.value)
  }

  function check() {

    var logindetails = axios.post(
      "https://netflix-backend-1-mqno.onrender.com/login",
      {
        "useremail": email,
        "password": pass
      }
    )

    logindetails.then(function (data) {

      if (data.data === true) {
        navigate("/success")
      } else {
        setloginerror(true)
      }

    })
  }

  return (

    <div className="h-screen bg-linear-to-b from-[#431518] to-[#1F1C18] via-[#1F1C18] via-25%">

      <div className="font-extrabold text-5xl text-[#e50914] p-10">
        <h1>Netflix</h1>
      </div>

      <div className="flex justify-center items-center h-[60vh]">

        <div className="flex flex-col text-white items-start gap-4">

          <h2 className="text-3xl font-bold">
            Log In
          </h2>

          <input
            type="text"
            name="email"
            onChange={handleemail}
            placeholder="Enter your email...."
            value={email}
            className="border border-amber-50 p-2 rounded"
          />

          {emailerror && (
            <p className="text-red-500 text-sm">
              Invalid Email Address
            </p>
          )}

          <input
            type="password"
            name="password"
            onChange={handlepass}
            placeholder="Enter your password..."
            value={pass}
            className="border border-amber-50 p-2 rounded"
          />

          <button
            onClick={check}
            className="bg-red-600 px-4 py-2 rounded hover:bg-red-700"
          >
            Login
          </button>
          {loginerror && (
            <p className="text-red-500 text-sm">
              Invalid Login Credintials
            </p>
          )}

        </div>

      </div>

    </div>
  )
}

export default App