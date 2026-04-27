import { useContext } from "react";
import { ProfileContext } from "./ProfileContext";

export default function ProfileAddress() {
  const profile = useContext(ProfileContext);

  return (
    <>
      {/* tanpa adanya props kita langsung mendapatkan value dari profile dari parent */}
      <h2>Profile Addres</h2>
      <p>Alamat {profile}</p>
    </>
  );
}
