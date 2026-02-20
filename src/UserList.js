import React, { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div
      style={{
        backgroundColor: "#e3f2fd", // 🔵 couleur de fond
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <h1 style={{ textAlign: "center", color: "#0d47a1" }}>
        Liste des utilisateurs
      </h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {listOfUser.map((user) => (
          <div
            key={user.id}
            style={{
              backgroundColor: "#ffffff",
              width: "250px",
              margin: "10px",
              padding: "15px",
              borderRadius: "15px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              textAlign: "center",
            }}
          >
            <h3 style={{ color: "#1976d2" }}>{user.name}</h3>
            <p>Email : {user.email}</p>
            <p>Ville : {user.address.city}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserList;