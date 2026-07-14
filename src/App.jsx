import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [member, setMember] = useState({
    memberId: "",
    name: "",
    age: "",
    gender: "",
    membershipPlan: "",
    inactive: false,
    joinedAt: "",
    phoneNumber: "",
  });

  const [members, setMembers] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setMember({
      ...member,
      [name]: name === "inactive" ? value === "true" : value,
    });
  };

  const createMember = async () => {
    await fetch("", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(member),
    });

    alert("Member Added Successfully");

    setMember({
      memberId: "",
      name: "",
      age: "",
      gender: "",
      membershipPlan: "",
      inactive: false,
      joinedAt: "",
      phoneNumber: "",
    });

    getMembers();
  };

  const getMembers = async () => {
    const response = await fetch("https://gym-backend-dxzn.onrender.com/all/members");
    const data = await response.json();
    setMembers(data);
  };

  const updateMember = async (memberId) => {
    const name = prompt("Enter New Name:");
    const age = prompt("Enter New Age:");
    const gender = prompt("Enter Gender:");
    const membershipPlan = prompt("Enter Membership Plan:");
    const phoneNumber = prompt("Enter Phone Number:");
    const joinedAt = prompt("Enter Joined Date:");

    await fetch("https://gym-backend-dxzn.onrender.com/update/member", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        memberId,
        name,
        age,
        gender,
        membershipPlan,
        phoneNumber,
        joinedAt,
      }),
    });

    alert("Member Updated Successfully");
    getMembers();
  };

  const deleteMember = async (memberId) => {
    await fetch("https://gym-backend-dxzn.onrender.com/delete/member", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        memberId,
      }),
    });

    alert("Member Deleted Successfully");
    getMembers();
  };

  useEffect(() => {
    getMembers();
  }, []);

  return (
    <div className="container">

      {/* Navigation Bar */}
      <nav className="navbar">
        <h2 className="logo">🏋️ Gym Member Directory</h2>

        <ul className="nav-links">
          <li><a href="#">Home</a></li>
          <li><a href="#addmember">Add Member</a></li>
          <li><a href="#members">Members</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </nav>

      <h1 className="title" id="addmember">
        Add New Member
      </h1>

      <div className="form-container">

        <input
          type="text"
          name="memberId"
          placeholder="Member ID"
          value={member.memberId}
          onChange={handleChange}
        />
        <br />
        <br />

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={member.name}
          onChange={handleChange}
        />
        <br />
        <br />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={member.age}
          onChange={handleChange}
        />
        <br />
        <br />

        <input
          type="text"
          name="gender"
          placeholder="Gender"
          value={member.gender}
          onChange={handleChange}
        />
        <br />
        <br />

        <input
          type="text"
          name="membershipPlan"
          placeholder="Membership Plan"
          value={member.membershipPlan}
          onChange={handleChange}
        />
        <br />
        <br />

        <select
          name="inactive"
          value={member.inactive}
          onChange={handleChange}
        >
          <option value={false}>Active</option>
          <option value={true}>Inactive</option>
        </select>

        <br />
        <br />

        <input
          type="date"
          name="joinedAt"
          value={member.joinedAt}
          onChange={handleChange}
        />
        <br />
        <br />

        <input
          type="text"
          name="phoneNumber"
          placeholder="Phone Number"
          value={member.phoneNumber}
          onChange={handleChange}
        />
        <br />
        <br />

        <button className="add-btn" onClick={createMember}>
          Add Member
        </button>

      </div>

      <hr />

      <h2 className="sub-title" id="members">
        Gym Members List
      </h2>

      <div className="table-container">

        <table border="1" cellPadding="10" cellSpacing="0">

          <thead>
            <tr>
              <th>Member ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Membership Plan</th>
              <th>Inactive</th>
              <th>Joined Date</th>
              <th>Phone Number</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {members.map((item) => (
              <tr key={item._id}>
                <td>{item.memberId}</td>
                <td>{item.name}</td>
                <td>{item.age}</td>
                <td>{item.gender}</td>
                <td>{item.membershipPlan}</td>
                <td>{item.inactive ? "Yes" : "No"}</td>
                <td>{item.joinedAt?.substring(0, 10)}</td>
                <td>{item.phoneNumber}</td>

                <td>

                  <button
                    className="update-btn"
                    onClick={() => updateMember(item.memberId)}
                  >
                    Update
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteMember(item.memberId)}
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default App;
