import { useContext } from "react";
import { ProfileContext } from "./ProfileContext";

export default function Profile() {
  const profile = useContext(ProfileContext);

  return (
    <>
      {/* tanpa adanya props kita langsung mendapatkan value dari profile dari parent */}
      <h2>Profile</h2>
      <p>Hello {profile}</p>
    </>
  );
}
