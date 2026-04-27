import { useState } from "react";
import Profile from "./Profile";
import ProfileAddress from "./ProfileAddres";
import { ProfileContext } from "./ProfileContext";
import ProfileForm from "./ProfileForm";

export default function ProfileApp() {
  const [name, setName] = useState("pasek adi");

  return (
    <>
      {/* value jhon kei akan di terima oleh profilecontext, profile, and profileaddres  karena provider */}
      <ProfileContext.Provider value={name}>
        <h1>Profile App</h1>
        <ProfileForm name={name} setName={setName} />
        <Profile />
        <ProfileAddress />
      </ProfileContext.Provider>
    </>
  );
}
