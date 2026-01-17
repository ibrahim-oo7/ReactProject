import { useSelector,useDispatch } from "react-redux";
import { updateUserProfile ,updateUserPassword} from "../redux/actionCreatore";

import { useState } from "react";
import Header from "./header"
import { useNavigate } from "react-router-dom";
import Sidebar from "./sidbar";
export default function Body(){
    const navigate = useNavigate()
    const dispatch = useDispatch();
    const user = useSelector(state => state.user);
    const users = useSelector(state => state.users);
    const thisUser = users.find(u => u.username === user);
    
    
    const [name,setname] = useState('');
    const [lastname,setLastname] = useState('');
    const [email,setEmail] = useState('');
    const [number,setNumber] = useState('');


    const [currentpassword,setCurrentpassword] = useState('');
    const [confirmCurrentpassword,setConfirmCurrentpassword] = useState('');
    const [newpassword,setnewpassword] = useState('');
    const [confirmNewpassword,setConfirmNewpassword] = useState('');

    
const handleUpdateProfile = (e) => {
  e.preventDefault();

  if (!name || !lastname || !email || !number) {
    alert("All fields are required");
    return;
  }

  dispatch(
    updateUserProfile(thisUser.username, {
      name,
      lastname,
      email,
      number
    })
  );
};
const handleUpdatePassword = (e) => {
  e.preventDefault();

  if (
    !currentpassword ||
    !confirmCurrentpassword ||
    !newpassword ||
    !confirmNewpassword
  ) {
    alert("All password fields are required");
    return;
  }

  if (currentpassword !== confirmCurrentpassword) {
    alert("Current passwords do not match");
    return;
  }

  if (newpassword !== confirmNewpassword) {
    alert("New passwords do not match");
    return;
  }
    dispatch(
    updateUserPassword(thisUser.username, newpassword)
  );

  setCurrentpassword("");
  setConfirmCurrentpassword("");
  setnewpassword("");
  setConfirmNewpassword("");
  alert("password changed !");
};
    return(
    <>
    <Header/> 
    <div class="layout">
      <Sidebar/>
     <main class="content">
            <div class="left-column">
            <div class="card profile-card">
                <img className="image" src={thisUser?.image} alt="profile" />
                <h3>{user}</h3>
                <p>{thisUser?.email}</p>
            </div>

            <div class="card info-card">
                <h4>Information</h4>
                <p><strong>Name:</strong> {thisUser?.name}, {thisUser?.lastname}</p>
                <p><strong>Email:</strong> {thisUser?.email}</p>
                <p><strong>Tel:</strong> {thisUser?.number}</p>
               
            </div>
            </div>

            <div class="card settings-card">
            <h3>User Settings</h3>

            <h4>Details</h4>
            <div >
                <form class="grid" action="" onSubmit={handleUpdateProfile}>
                <input type="text"  value={name} onChange={(e) => setname(e.target.value)}  placeholder="Name" />
                <input type="text"  value={lastname} onChange={(e) => setLastname(e.target.value)}  placeholder="Last Name" />
                <input type="email"  value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
                <input type="text"  value={number} onChange={(e) => setNumber(e.target.value)} placeholder="Tel - Number" />
                <button class="btn">Save changes</button>
                </form>            
                </div>
            <h4>Password</h4>
            <div >
            <form class="grid" action="" onSubmit={handleUpdatePassword}>
                <input type="password" value={currentpassword} onChange={(e) => setCurrentpassword(e.target.value)} placeholder="Current password" />
                <input type="password" value={confirmCurrentpassword} onChange={(e) => setConfirmCurrentpassword(e.target.value)} placeholder="Confirm password" />
                <input type="password" value={newpassword} onChange={(e) => setnewpassword(e.target.value)} placeholder="New password" />
                <input type="password" value={confirmNewpassword} onChange={(e) => setConfirmNewpassword(e.target.value)} placeholder="Confirm new password" />
                <button class="btn">Save changes</button>
            </form>                
            </div>

            <div class="actions">
                
                <a href="#">Forgot your password?</a>
            </div>
            </div>

        </main>

</div>
   </>
    )
}