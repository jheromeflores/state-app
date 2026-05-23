import "./App.css";



function App() {
  return (
   <div className="form-header">
        <div className="logo-section">
          <div className="logo-box">
            {}
            <div className="logo-text">COLLEGE NAME</div>
          </div>
        </div>
        <div className="header-text">
          <h1>College Enrollment Form</h1>
          <p>Complete the registration form with attention to detail</p>
      </div>

      {/* Form */}
      <form className="form">
        {/* Full Name */}
        <div className="form-row">
          <label>Full Name</label>

          <div className="input-group two">
            <div>
              <input type="text" />
              <small>First Name</small>
            </div>

            <div>
              <input type="text" />
              <small>Last Name</small>
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="form-row">
          <label>Address</label>

          <div className="input-group">
            <input type="text" />
            <small>Street Address</small>

            <div className="two">
              <div>
                <input type="text" />
                <small>City</small>
              </div>

              <div>
                <input type="text" />
                <small>State / Province</small>
              </div>
            </div>
          </div>
        </div>

        {/* Birth Date */}
        <div className="form-row">
          <label>Birth Date</label>

          <div className="input-group three">
            <div>
              <input type="text" />
              <small>Date</small>
            </div>

            <div>
              <input type="text" />
              <small>Month</small>
            </div>

            <div>
              <input type="text" />
              <small>Year</small>
            </div>
          </div>
        </div>

        {/* Gender */}
        <div className="form-row">
          <label>Gender</label>

          <div className="checkbox-group">
            <label>
              <input type="checkbox" />
              Male
            </label>

            <label>
              <input type="checkbox" />
              Female
            </label>

            <label>
              <input type="checkbox" />
              Prefer not to say
            </label>
          </div>
        </div>

        {/* Student Number */}
        <div className="form-row">
          <label>Student Number</label>

          <div className="input-group">
            <input type="text" />
            <small>Phone Number</small>
          </div>
        </div>

        {/* Email */}
        <div className="form-row">
          <label>Student Email</label>

          <div className="input-group">
            <input type="email" />
            <small>example@dumbocollege.edu</small>
          </div>
        </div>

        {/* Comments */}
        <div className="form-row">
          <label>Additional Comments</label>

          <textarea rows={5}></textarea>
        </div>

        {/* Button */}
        <div className="submit-row">
          <button type="submit">Submit Application</button>
        </div>
      </form>
    </div>
  );
}

export default App;